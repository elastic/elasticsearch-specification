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
import { RuleTester } from '@typescript-eslint/rule-tester'
import { specFile, specRuleTester } from './_tester.js'
import rule from '../rules/no-same-name-as-enclosing-type.js'

const ruleTester = new RuleTester({
  languageOptions: {
    parserOptions: {
      projectService: {
        allowDefaultProject: ['*.ts*'],
      },
      tsconfigRootDir: import.meta.dirname,
    },
  },
})

ruleTester.run('no-same-name-as-enclosing-type', rule, {
  valid: [
    `class MyClass { 
      field: integer
      anotherfield: string 
    }`,
    `class MyClass { 
      /** @codegen_name new_name **/
      myclass: integer
    }`,
    {
      name: 'value body with a codegen name that differs from the request type name',
      code: `/** @rest_spec_name inference.chat_completion */
      export interface Request {
        /** @codegen_name chat_completion */
        body: RequestChatCompletion
      }`
    },
    {
      name: 'body property with the request type name and a different codegen name',
      code: `/** @rest_spec_name inference.chat_completion */
      export interface Request {
        body: {
          /** @codegen_name completion */
          chat_completion_request: string
        }
      }`
    },
    {
      name: 'request without a rest spec name',
      code: `export interface Request {
        /** @codegen_name chat_completion_request */
        body: RequestChatCompletion
      }`
    },
    {
      name: 'response class outside the specification',
      code: `class Response {
        /** @codegen_name response */
        body: integer
      }`
    }
  ],
  invalid: [
    {
      code: `class MyClass { MyClass: integer }`,
      errors: [{ messageId: 'shouldNotUseClassNameForFieldNames' }]
    },
    {
      code: `class MyClass { myclass: integer }`,
      errors: [{ messageId: 'shouldNotUseClassNameForFieldNames' }]
    },
    {
      code: `class MyClass { 
        field: integer
        anotherfield: string
        myclass: boolean 
        }`,
      errors: [{ messageId: 'shouldNotUseClassNameForFieldNames' }]
    },
    {
      code: `class MyClass {
        field: integer
        anotherfield: string
        /** @codegen_name myclass **/
        myclass: boolean 
        }`,
      errors: [{ messageId: 'shouldNotUseClassNameForFieldNames' }]
    },
    {
      name: 'other field name with the class name as codegen name',
      code: `class MyClass {
        /** @codegen_name myclass */
        other: integer
      }`,
      errors: [{ messageId: 'shouldNotUseClassNameForFieldNames' }]
    },
    {
      name: 'description before a codegen name that equals the class name',
      code: `class MyClass {
        /**
         * Some description.
         * @codegen_name myclass
         */
        myclass: integer
      }`,
      errors: [{ messageId: 'shouldNotUseClassNameForFieldNames' }]
    },
    {
      name: 'field name with underscores',
      code: `class MyClass {
        my_class: integer
      }`,
      errors: [{ messageId: 'shouldNotUseClassNameForFieldNames' }]
    },
    {
      name: 'value body with the request type name as codegen name',
      code: `/** @rest_spec_name inference.chat_completion */
      export interface Request {
        /** @codegen_name chat_completion_request */
        body: RequestChatCompletion
      }`,
      errors: [{
        messageId: 'shouldNotUseEndpointTypeNameForMemberNames',
        data: { name: 'chat_completion_request', kind: 'request', endpoint: 'inference.chat_completion' }
      }]
    },
    {
      name: 'endpoint without a namespace',
      code: `/** @rest_spec_name search */
      export interface Request {
        /** @codegen_name search_request */
        body: SearchRequestBody
      }`,
      errors: [{
        messageId: 'shouldNotUseEndpointTypeNameForMemberNames',
        data: { name: 'search_request', kind: 'request', endpoint: 'search' }
      }]
    },
    {
      name: 'body property with the request type name',
      code: `/** @rest_spec_name inference.chat_completion */
      export interface Request {
        body: {
          chat_completion_request: string
        }
      }`,
      errors: [{
        messageId: 'shouldNotUseEndpointTypeNameForMemberNames',
        data: { name: 'chat_completion_request', kind: 'request', endpoint: 'inference.chat_completion' }
      }]
    }
  ],
})

specRuleTester.run('no-same-name-as-enclosing-type for responses', rule, {
  valid: [
    {
      name: 'value body with the codegen name response',
      filename: specFile('_global/index/IndexResponse.ts'),
      code: `export class Response {
        /** @codegen_name response */
        body: WriteResponseBase
      }`
    }
  ],
  invalid: [
    {
      name: 'value body with the response type name as codegen name',
      filename: specFile('_global/index/IndexResponse.ts'),
      code: `export class Response {
        /** @codegen_name index_response */
        body: WriteResponseBase
      }`,
      errors: [{
        messageId: 'shouldNotUseEndpointTypeNameForMemberNames',
        data: { name: 'index_response', kind: 'response', endpoint: 'index' }
      }]
    },
    {
      name: 'endpoint in a namespace',
      filename: specFile('indices/create/IndicesCreateResponse.ts'),
      code: `export class Response {
        /** @codegen_name create_response */
        body: IndicesCreateResponseBody
      }`,
      errors: [{
        messageId: 'shouldNotUseEndpointTypeNameForMemberNames',
        data: { name: 'create_response', kind: 'response', endpoint: 'indices.create' }
      }]
    }
  ]
})
