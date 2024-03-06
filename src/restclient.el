:github-token =eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwibG9naW4iOiJwaW1zLXB2IiwiYWRtaW4iOnRydWUsInJvbGVzIjpbXSwicHJvcGVydGllcyI6eyJzZW5kX2NyZWRlbnRpYWxzIjpmYWxzZX0sImlhdCI6MTY4NjU2NjQ5NywiZXhwIjoxNjg2NjUyODk3fQ.Gpa3JjVpUeVM2pxnLSW3xrWF_F013h5Iv2UbOlgnDrQ

:headers = <<
Authorization: Bearer :github-token
User-Agent: Emacs
Content-Type: application/json
#

#getting users
GET http://aws-uat:3001/user-management/users



#getting groups
GET http://aws-uat:3001/user-management/groups


#getting user
GET http://aws-uat:3001/user-management/users/1001



#getting group id
GET http://aws-uat:3001/user-management/groups/1




#getting group id
GET http://aws-uat:3001/user-management/roles


#getting user view
GET http://aws-uat:3001/user-management/resources/1


#getting operations
GET http://aws-uat:3001/user-management/auth-operations


#getting operation
GET http://aws-uat:3001/user-management/auth-operations/1



#getting rules
GET http://localhost:3001/user-management/rules


#getting attributes 
GET http://localhost:3001/user-management/resources/entity-types/4/attributes




#getting systems
GET http://aws-uat:3001/user-management/systems
:headers


#topologies
GET http://aws-uat:3001/entity/products/70428403
:headers


#operations 
POST http://pims.powdervalley.com:3001/sync-module/operation-logs
:headers

{
  "columnHeaders": [
    {
      "name": "ID",
      "id": "operationid",
      "search": {
        "value": "25ceab2c-5f00-4926-9fed-1f2d8b159c25"
      }
    },
    {
      "name": "Name",
      "id": "customoperationname"
    },
    {
      "name": "Type",
      "id": "entitytypeid"
    },
    {
      "name": "Entities",
      "id": "processedentities"
    },
    {
      "name": "Timestamps",
      "id": "startedat"
    },
    {
      "name": "List",
      "id": "parent_customoperationname"
    },
    {
      "name": "Incremental",
      "id": "modifiedafter"
    },
    {
      "name": "User",
      "id": "user"
    },
    {
      "name": "Status",
      "id": "haserrors"
    }
  ],
  "rows": [],
  "pagination": {
    "page": 0,
    "rowsPerPage": 15
  }
}
