/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import {ESLintUtils} from '@typescript-eslint/utils';
import {getJsDoc, tagValue} from '../utils/jsdoc.js';
import {isRequest, properties, propertyName, propertyType, requestSection} from '../utils/spec.js';

const createRule = ESLintUtils.RuleCreator(name => `https://example.com/rule/${name}`)

/**
 * Finds if selected field has a @codegen_name comment above
 * @param comments - Array of comments from the class
 * @param field - Definition of the field
 * @returns {boolean}
 */
function commentAboveFieldHasCodegenName(comments, field) {
    for (const comment of comments) {
        if (comment.loc.end.line === field.loc.start.line-1) { // checking the comment is one line above the field
            if (comment.value && comment.value.includes("@codegen_name")){
                const newName = comment.value.replaceAll("*","").trim().split(" ")[1]
                if (newName !== field.name) return true
            }
        }
    }
    return false
}

/**
 * The members of a request that a client puts on its request type: the path parts, the query parameters, the
 * properties of the body, and a body that is one value.
 */
function requestMembers(request) {
    const members = ['path_parts', 'query_parameters', 'body'].flatMap(section => requestSection(request, section))
    const body = properties(request).find(property => propertyName(property) === 'body')
    if (body != null && propertyType(body)?.type !== 'TSTypeLiteral') {
        members.push(body)
    }
    return members
}

export default createRule({
    name: 'no-same-name-as-enclosing-type',
    create(context) {
        return {
            ClassDeclaration(node) {
                if (!node.id || !node.id.name) {
                    return; // anonymous class - nothing to check
                }
                const services = ESLintUtils.getParserServices(context)
                const tsClass = services.esTreeNodeToTSNodeMap.get(node);
                if (!tsClass || !tsClass.members) {
                    return; // no fields
                }
                const className = node.id.name;
                for (const element of node.body.body) {
                    if (element.type === "PropertyDefinition" && element.key.name && element.key.type === "Identifier") {
                        const fieldName = element.key.name
                        const field = element.key;
                        if (String(fieldName).toUpperCase() === className.toUpperCase()) {
                            const sourceCode = context.sourceCode;
                            const commentsInside = sourceCode.getCommentsInside(node)
                            if (!commentsInside || commentsInside.length === 0 || !commentAboveFieldHasCodegenName(commentsInside, field)) {
                                context.report({
                                    node,
                                    messageId: 'shouldNotUseClassNameForFieldNames',
                                    data: {
                                        class: className,
                                        suggestion: 'Either change the class name, or if it\'s not possible, use a different codegen name for the field by commenting it with /** @codegen_name different_name **/.'
                                    }
                                })
                            }
                        }
                    }
                }
            }
            ,
            TSInterfaceDeclaration(node) {
                if (!isRequest(node)) {
                    return;
                }
                const sourceCode = context.sourceCode;
                const endpoint = tagValue(getJsDoc(sourceCode, node), 'rest_spec_name')
                if (endpoint == null) {
                    return;
                }
                // The interface name is `Request` for each endpoint. A client names the request type after the
                // endpoint, so the type of `inference.chat_completion` and a member `chat_completion_request` get
                // the same identifier.
                const typeName = `${endpoint.split('.').pop()}_request`
                for (const member of requestMembers(node)) {
                    const name = tagValue(getJsDoc(sourceCode, member), 'codegen_name') ?? propertyName(member)
                    if (name === typeName) {
                        context.report({
                            node: member,
                            messageId: 'shouldNotUseRequestTypeNameForMemberNames',
                            data: {name, endpoint}
                        })
                    }
                }
            }
            ,
        }
    },
    meta:
        {
            docs: {
                description: 'A class must not have a field with the name of the class, and a request must not have a member with the name `<endpoint>_request`. Both give a member with the name of its enclosing type, which is breaking for some client libraries.'
            }
            ,
            messages: {
                shouldNotUseClassNameForFieldNames: 'Class "{{class}}" has invalid fields. {{suggestion}}.',
                shouldNotUseRequestTypeNameForMemberNames: 'The member "{{name}}" has the name that a client gives the request type of "{{endpoint}}". Use a different codegen name by commenting it with /** @codegen_name different_name */.'
            }
            ,
            type: 'suggestion',
        }
    ,
    defaultOptions: []
})
