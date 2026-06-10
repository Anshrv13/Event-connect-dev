const GET_USERS = `#graphql
    query {
        users {
            email
            name
            id
            friends{
                name
                email
            }
        }
    }
`

const GET_SEARCH_RESULTS = `#graphql
    query ($userID: ID!, $search: String!) {
        getUserSearchMessages(userID: $userID, search: $search) {
            content
            deleted {
               deleteForAll
            }
        }
    }
`

const GET_USER_FRIEND = `#graphql
    query ($email: String!, $id: ID!) {
        userSearch(query: $email, curUser: $id) {
            isFriend
            user{
                id
                name
                email
            }
        }
    }
`

const GET_USER_EVENTS = `#graphql
    query($userID: ID!){
        userEvents(userID: $userID){
            id
            title
            startDate
            endDate
            location
            description
            host {
                id
                name
            }
            type
            totalDays
            workHours
            payRate
            image
            roles {
                role
                selected
                applicants{
                    status
                    applicant
                    appliedAt
                }
            }
        }
    }
`

const GET_ALL_EVENTS = `#graphql
    query {
        events {
            id
            title
            startDate
            endDate
            location
            description
            host {
                name
                id
                email
            }
            type
            totalDays
            workHours
            payRate
            image
            roles {
                role
                selected
                applicants{
                    status
                    applicant
                }
            }
        }
    }
`

const GET_USER_APPLIED_EVENTS = `#graphql
    query($userID: ID!){
    userAppliedEvents(userID: $userID){
        id
        title
        startDate
        endDate
        location
        description
        host{
            name
        }
        type
        totalDays
        workHours
        payRate
        image
        roles {
            role
            selected
            applicants{
                status
                appliedAt
                applicant
            }
        }
    }
}
`

export { GET_USERS, GET_SEARCH_RESULTS, GET_USER_FRIEND, GET_USER_EVENTS, GET_ALL_EVENTS, GET_USER_APPLIED_EVENTS }