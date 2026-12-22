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

import {
  EmbeddingContentObject,
  EmbeddingContentObjectItem
} from '@inference/_types/CommonTypes'
import { Dictionary } from '@spec_utils/Dictionary'

/**
 * The input for the `decision` task.
 * Either a string, an object, or a `content` object.
 * The object form additionally allows specifying images.
 * The `content` object form allows specifying an input that is made of several parts, for example a text and an image.
 * The parts are one input and not a batch: each question is answered once about all the parts together, in the order they are given.
 * The `content` object form is available in Elasticsearch 9.7.0 and later.
 * An array is not accepted as the input.
 * The `decision` task currently only supports the `text` and `image` types.
 * @codegen_names string, object, content
 */
export type DecisionInput =
  | string
  | EmbeddingContentObjectItem
  | EmbeddingContentObject

/**
 * The task settings of the `decision` task.
 */
export class DecisionTaskSettings {
  /**
   * The questions to answer, keyed by question name. The answers in the response use the same names.
   * The questions replace the ones of the inference endpoint as a whole. At least one question is required.
   */
  questions?: Dictionary<string, DecisionQuestion>
}

/**
 * A question answered by the `decision` task.
 * The type of the question determines the type of its answer.
 * @variants internal tag='type'
 */
export type DecisionQuestion =
  | PredicateDecisionQuestion
  | ChoiceDecisionQuestion
  | ScoreDecisionQuestion

export class DecisionQuestionBase {
  /**
   * A description of what to decide. It must not be empty.
   */
  instructions: string
}

/**
 * A question answered with the probability that the statement in `instructions` is true.
 */
export class PredicateDecisionQuestion extends DecisionQuestionBase {
  type: 'predicate'
}

/**
 * A question answered with one option out of a fixed set of choices.
 */
export class ChoiceDecisionQuestion extends DecisionQuestionBase {
  type: 'choice'
  /**
   * The options to choose from, each mapped to an optional description. At least two choices are required.
   */
  choices: Dictionary<string, string | null>
}

/**
 * A question answered with the probability-weighted position on an ordered scale of levels.
 */
export class ScoreDecisionQuestion extends DecisionQuestionBase {
  type: 'score'
  /**
   * The levels of the scale, ordered from lowest to highest. At least two levels are required.
   */
  levels: Array<DecisionScoreLevel>
}

/**
 * A level of a `score` question: either a plain label, or an object with a label and an optional description.
 * @codegen_names label, object
 */
export type DecisionScoreLevel = string | DecisionScoreLevelObject

export class DecisionScoreLevelObject {
  /**
   * The label of the level.
   */
  label: string
  /**
   * A description of the level.
   */
  description?: string
}
