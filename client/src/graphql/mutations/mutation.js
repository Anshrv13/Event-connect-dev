const CREATE_EVENT = `#graphql 
    mutation createEvent($title: String!, $description: String!, $type: String!, $location: String!, $host: ID!, $totalDays: Int!, $workHours: Int!, $payRate: Int!, $startDate: Date!, $endDate: Date!, $roles: [RolesInput!]!){
        createEvent(title: $title, description: $description, type: $type, location: $location, host: $host, totalDays: $totalDays, workHours: $workHours, payRate: $payRate, startDate: $startDate, endDate: $endDate, roles: $roles){
        id
        title
        roles {
            role
            selected
            }
        }
    }
`
const EDIT_EVENT = `#graphql
    mutation editEvent($eventID: ID!, $title: String!, $description: String!, $type: String!, $location: String!, $totalDays: Int!, $workHours: Int!, $payRate: Int!, $startDate: Date!, $endDate: Date!, $roles: [RolesInput!]!){
        editEvent(eventID: $eventID, title: $title, description: $description, type: $type, location: $location, totalDays: $totalDays, workHours: $workHours, payRate: $payRate, startDate: $startDate, endDate: $endDate, roles: $roles){
            id
        }
    }
`

const DELETE_EVENT = `#graphql
    mutation deleteEvent($eventID: ID!){
        deleteEvent(eventID: $eventID){
            id
            title
        }
    }
`

const UPDATE_APPLICANT_STATUS = `#graphql
    mutation updateStatus($eventID: ID!, $role: String!, $applicantID: ID!, $status: String!){
        updateApplicationStatus(eventID: $eventID, role: $role, applicantID: $applicantID, status: $status){
            id
        }
    }
`

const APPLY_EVENT = `#graphql
    mutation applyEvent($eventID: ID!, $role: String!, $applicantID: ID!){
        applyEvent(eventID: $eventID, role: $role, applicantID: $applicantID){
            id
            title
            roles {
                role
                selected
                applicants {
                    applicant
                    status
                }
            }
        }
    }`
// TODO: Add friend from user events list
export { CREATE_EVENT, EDIT_EVENT, DELETE_EVENT, UPDATE_APPLICANT_STATUS, APPLY_EVENT }