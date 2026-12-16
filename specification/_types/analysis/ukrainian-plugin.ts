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

import { StopWords } from './StopWords'

/**
 * An analyzer for Ukrainian text that uses the Morfologik stemmer, provided by the `analysis-ukrainian` plugin.
 */
export class UkrainianAnalyzer {
  type: 'ukrainian'
  /**
   * A predefined stop words list like `_english_`, or an array of stop words.
   * Defaults to the Ukrainian stop words from the Lucene `UkrainianMorfologikAnalyzer`.
   */
  stopwords?: StopWords
  /**
   * The path to a file that contains a list of stop words to remove.
   * This path must be absolute or relative to the `config` location, and the file must be UTF-8 encoded. Each stop word in the file must be separated by a line break.
   */
  stopwords_path?: string
  /**
   * If `true`, stop word matching is case insensitive.
   * @server_default false
   */
  stopwords_case?: boolean
  /**
   * Words that aren't stemmed.
   */
  stem_exclusion?: string[]
}
