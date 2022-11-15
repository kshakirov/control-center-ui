:github-token = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTAwMSwibG9naW4iOiJrc2hha2lyb3YiLCJhZG1pbiI6dHJ1ZSwicm9sZXMiOlsxMDAxXSwicHJvcGVydGllcyI6e30sImlhdCI6MTY3MjgyNjMzMCwiZXhwIjoxNjcyOTEyNzMwfQ.6OBfKgLOY-wPhUFflUH8suE1GmHb5HYph6WHUvI8gEY

:headers = <<
Authorization: Bearer :github-token
User-Agent: Emacs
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
GET  http://aws-uat:3001/system/topologies
:headers


