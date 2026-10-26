## Reference class structure 

User class 
```
class User
	uuid userId
	string firstName
	string lastName
	string emailId
```

Ownership class
```
class ownershipInfo
	boolean isOwner
	User author
```

Article class
```
class Article	
	int articleId
	ownershipInfo[] authors
	long createdAt
	long updatedAt
	Content[] structure
	- display()
	- edit()
	- download()

```

Question class : an Article specialization 
```
class Question extends Article
	override display()
	override edit()
	override download()
```

## similar class for other types Question|quote
difference between types

| Type | Details | 
| --- | --- | 
| Article (default) | this type stores different content types in structure[] without restriction |
| Question | this type only allows two contents, structure[0] for question and structure[1] for answer |
| quote | this type only allows one content |


Content class
```
class Content 
	int contentId
	int lastEditted
    string content
	String history[]
	- show()
	- edit()
```	

embed class : content specialization
```
class embed	extends Content
	int articleId
	-override show()
	-override edit()
```	

markdown class : content specialization

```
class markdown extends Content
	-override show()
	-override edit()
```	


**create similar classes for other content types text|markdown|type_embed|tiptap|lexical|image**


---------------------

## Reference api call structure and rendering

sample article details api call response


## Sample JSON structure for a Markdown article with front matter:

**Article Doc** represent markdown article as a JSON object with the following structure:

```json
{
  "id": "example-article",
  "title": "Example Article",
  "slug": "example-article",
  "summary": "A brief summary of the example article.",
  "tags": ["example", "markdown", "tutorial"],
  "references": ["https://example.com/reference"],
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-02T00:00:00Z",
  "structure": [
    {
        "type": "markdown",
        "content": "# Example Article\n\nThis is an example of a Markdown article with front matter."
    },
    {
      "type": "code",
      "language": "javascript",
      "content": "console.log('Hello, world!');"
    },
    {
      "type": "embed",
      "articleId": "1234567",
      "content": "/samples/sample-article-1234567"
    }
  ]
}
```


