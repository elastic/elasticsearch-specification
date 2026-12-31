# How to add a new API

It might happen that a new API in Elasticsearch is not yet defined
in this repository.
This document explains how to add a new endpoint and how to add a new endpoint definition.

> [!TIP]
> To learn more about how to write docs specifically for our [API references](https://www.elastic.co/docs/api/), refer to the [Contribute to Elastic API docs](https://www.elastic.co/docs/extend/contribute/api-docs/).

## Documentation checklist for new APIs

The API reference is generated from this repository. A new endpoint is complete only when its definition carries the
documentation the API reference needs. Check each item before you open the pull request:

- [ ] **Operation summary and description.** The first phrase of the request's doc comment is a one-line summary that
  ends with a period. Leave a blank line, then write a longer description of what the API does.
- [ ] **Privileges.** Add `@index_privileges` and/or `@cluster_privileges` to the request. The value is a comma-separated
  list of privileges, not always an AND list. If any listed privilege is sufficient, or the authorization requirement is
  conditional, explain that in the operation description; see the [`@index_privileges`](modeling-guide.md#index_privileges)
  section of the Modeling Guide. Omit the tags only when any authenticated user can call the API.
- [ ] **Documentation link.** Give the endpoint a `@doc_id` and add its row to
  [`specification/_doc_ids/table.csv`](https://github.com/elastic/elasticsearch-specification/blob/main/specification/_doc_ids/table.csv).
  Use `@ext_doc_id` for the conceptual documentation page.
- [ ] **Property descriptions.** Every request and response property has a description. State the constraints the parser
  enforces (ranges, maximum lengths, mutually exclusive fields) and add `@server_default` when the server has a default.
- [ ] **Examples.** Add one valid request example and one success response example in the endpoint's `examples` folder.
  Add an example under `examples/{status}_response` for each status in the response's `exceptions`.
- [ ] **Availability.** Declare `@availability` for every flavor where the API exists (`stack` and/or `serverless`).
  Use `since` for the Stack release that introduced it; Serverless availability does not take a release version. Include
  stability and visibility.

## rest-api-spec

Note that you currently need to define endpoints twice:

 1. [elasticsearch/rest-api-spec](https://github.com/elastic/elasticsearch/tree/main/rest-api-spec/src/main/resources/rest-api-spec/api)
 2. elasticsearch-specification/specification (Elasticsearch specification as defined in this repository)

Now that the rest-api-spec endpoints are a strict subset of the Elasticsearch
specification endpoints, we are working to remove this limitation.

## How to add the definition of an endpoint

Once you have added a new endpoint definition, the next step is to add its type definition.
First, you should find the most appropriate place inside [`/specification`](https://github.com/elastic/elasticsearch-specification/blob/main/specification)
where to put the new definition. The content of [`/specification`](https://github.com/elastic/elasticsearch-specification/blob/main/specification)
tries to mimic the Elasticsearch online documentation, so you can use that as inspiration.
For example, the index document definition can be found in [`/specification/_global/index`](https://github.com/elastic/elasticsearch-specification/blob/main/specification/_global/index).

Once you have found the best place for the new definition, you should create a new file for it.
The filename should be the same as the type definition you are writing, for example:

```ts
// IndexRequest.ts
interface Request {}
```

```ts
// IndexResponse.ts
class Response {}
```

The request and response files should only contain the main type definition: everything else, from subtypes to enums, should
be placed in a separate file, usually called types.ts, at the same level in the hierarchy, for example:

[`/specification/_global/bulk/types.ts`](https://github.com/elastic/elasticsearch-specification/blob/main/specification/_global/bulk/types.ts)


or, if there are too many types, they can be organized in separate files in a `_types` folder:

[`/specification/_global/search/_types`](https://github.com/elastic/elasticsearch-specification/blob/main/specification/_global/search/_types)

In general, try to use the fewest files possible, and check if a new type already exists before introducing it.

### Add the endpoint request definition

Request definitions are slightly different from other definitions.
It is required that the request definition is named `Request`.
A request definition is an interface and should contain these top level keys:

- `urls`: the URL paths templates and allowed HTTP methods
- `path_parts`: the path parameters (eg: `indices`, `id`...)
- `query_parameters`: the query parameters (eg: `timeout`, `pipeline`...)
- `body`: the body parameters (eg: `query` or user defined entities)

Furthermore, every request definition **must** contain these JS Doc tags:

- `@rest_spec_name`: the API name (eg: `search`, `indices.create`...).
- `@availability` Which flavor of Elasticsearch is this API available for? (eg `stack` or `serverless`)
  - `stability`: the API stability, one of `experimental`, `beta`, `stable`, `tech_preview`
  - `visibility`: the API stability, one of `public` or `private`.
  - `since`: the version of Elasticsearch when the API has been introduced (eg: `7.7.0`).
    This field is only available for `stack`. If the API is introduced in multiple major versions (eg: `8.19.0` and `9.1.0`), use the appropriate value in each branch.
  - `feature_flag`: the feature flag value, only valid if the `visibility` is set to `feature_flag`.
    This field is only available for `stack`.

NOTE: The `@rest_spec_name` affects the CLI command name. Refer to the [Modeling Guide](modeling-guide.md#additional-information) for more tips about these tags.

Following, you can find a template valid for any request definition.

```ts
 /**
 * <operation summary>. Must end with a period.
 *
 * <Optional longer description of the operation.>
 *
 * @rest_spec_name endpoint.name
 * @availability stack since=1.2.3 stability=stable|beta|experimental|tech_preview
 * @index_privileges <index privileges>
 * @cluster_privileges <cluster privileges>
 * @doc_id <doc id from specification/_doc_ids/table.csv>
 */
interface Request extends RequestBase {
  urls: [
    {
      path: "/path/with/{parts}"
      methods: ["POST"]
    }
  ]
  path_parts: {

  }
  query_parameters: {

  }
  body: {

  }
}
```

In some cases, the request could take one or more generics, in such case the definition will be:
```ts
 /**
 * <operation summary>. Must end with a period.
 *
 * <Optional longer description of the operation.>
 *
 * @rest_spec_name endpoint.name
 * @availability stack since=1.2.3 stability=stable|beta|experimental|tech_preview
 * @index_privileges <index privileges>
 * @cluster_privileges <cluster privileges>
 * @doc_id <doc id from specification/_doc_ids/table.csv>
 */
interface Request<Generic> extends RequestBase {
  urls: [
    {
      path: "/path/with/{parts}"
      methods: ["POST"]
    }
  ]
  path_parts: {

  }
  query_parameters: {

  }
  body: {

  }
}
```
And the generic will be used somewhere inside the definition.
There are cases where the generic might be the entire body, see [`IndexRequest`](https://github.com/elastic/elasticsearch-specification/blob/main/specification/_global/index/IndexRequest.ts).

### Add the endpoint response definition

Response definitions should always be defined **after** a request definition,
otherwise the compiler will not pick them up. It is required that the response
definition is named `Response`.

Following, you can find a template valid for any response definition.

```ts
class Response {
  body: {

  }
}
```

As you can see, for responses there are no custom top level keys, as the
response definition represents the body of a successful response.

#### Generics

In some cases, the response could take one or more generics, in such case the definition will be:

```ts
class Response<Generic> {
  body: {
    key: Generic
  }
}
```

And the generic will be used somewhere inside the definition.

#### Path/Query parameters csv

In case the server accepts either a string or comma separated values for path or query parameters, they can be mapped as:

```ts
export type MyAlias = string | string[]

path_parts: {
    param_name?: MyAlias
}
query_parameters: {
    param_name?: MyAlias
}
```

The statically typed clients will take care of proper serialization.

The right alias might exist already, so always check [common.ts](https://github.com/elastic/elasticsearch-specification/blob/main/specification/_types/common.ts) first.

> [!WARNING]
> If the same `string | string[]` construct (or alias) is also used in body/interface properties, clients will serialize these values to a standard JSON array instead - which might or might not be desired.

#### Exceptions

Normally, every API returns the exact same structure in case of error, which is defined
in [`ErrorResponseBase`](https://github.com/elastic/elasticsearch-specification/blob/main/specification/_types/Base.ts#L66-L75).
In some edge cases, the response structure may change. To document these cases, you should use the `exceptions` key.

```ts
class Response {
  body: SuccessResponseBodyType
  exceptions: [
    {
      /**
       * A brief description of the exception.
       */
      statusCodes: [404]
      body: NotFoundException
    }
  ]
}
```

Response examples in a non-200 `examples/{status}_response` folder are attached to the `exceptions` entry that lists that status code, so declare the status code here (using `ErrorResponseBase` as the `body` for a standard error) for the example to appear in the OpenAPI document.

### Add endpoint request and response examples

Add an `examples` folder and `request` and `xxx_response` subfolders (where `xxx` is the relevant response code). The file names within these folders should be unique (for example,`DownsampleRequestExample1.yaml` not `RequestExample1.yaml`).

These examples are for use in the API documentation and must adhere to the [OpenAPI 3.0 Example object specification](https://spec.openapis.org/oas/v3.0.3#example-object). They must have a `value` field that contains the request or response body.
If there are multiple examples for the endpoint, they must each have a brief `summary` field, which is used as the label for the example. You can also optionally provide an explanation in a `description` field.
In order to generate curl and console examples automatically, the request examples must also contain a `method_request`.

If an example applies to only Stack or Serverless Elasticsearch, add an optional `availability` field with a list of flavor names. Accepted values are `stack` and `serverless`. When omitted, the example applies to all contexts. This field works for both request and response examples.

```yaml
availability: [stack]
```

For example:

```yaml
summary: Sequence query
method_request: GET /my-data-stream/_eql/search
# type: request
description: >
  Run `GET /my-data-stream/_eql/search` to search for a sequence of events.
  The sequence starts with an event with an `event.category` of `file`, a `file.name` of `cmd.exe`, and a `process.pid` other than `2013`.
  It is followed by an event with an `event.category` of `process` and a `process.executable` that contains the substring `regsvr32`.
  These events must also share the same `process.pid` value.
value: |-
  {
    "query": """
      sequence by process.pid
        [ file where file.name == "cmd.exe" and process.pid != 2013 ]
        [ process where stringContains(process.executable, "regsvr32") ]
    """
  }
```

NOTE: A good example covers a very common use case or demonstrates a more complex but critical use case.
It involves realistic data sets (rather than generic "hello world" values).
If it requires detailed setup or explanations, however, it is more appropriate for coverage in longer-form narrative documentation.
