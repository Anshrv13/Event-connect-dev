import { Box, styled, InputBase, ButtonBase, debounce } from '@mui/material'
import { Add, Search as SearchIcon } from '@mui/icons-material'
import React, { useEffect, useState } from 'react'
import { useSelector } from "react-redux"
import { gql, useLazyQuery, useQuery } from '@apollo/client'
import { GET_USERS, GET_SEARCH_RESULTS, GET_USER_FRIEND } from '../graphql/queries/queries'
import { Loader } from '../components/Loader'

const Component = styled(Box)`
    background: #fff;
    height: 45px;
    border-bottom: 1px solid #f2f2f2;
    display: flex;
    align-items: center;
`
const Wrapper = styled(Box)`
    background-color: #f0f2f5;
    position: relative;
    margin: 0px 13px;
    width: 100%;
    border-radius: 10px;
`
const Icon = styled(Box)`
    position: absolute;
    height: 100%;
    padding: 6px 10px;
    color: #919191;
`
const Icon2 = styled(Box)`
    position: absolute;
    height: 100%;
    padding: 5px 390px;
    color: #919191;
`
const InputField = styled(InputBase)`
    width: 93%;
    padding: 16px;
    height: 15px;
    padding-left: 65px;
    font-size: 14px;
`
const AddIcon = styled(Add)`
    cursor: pointer;
    // position: absolute;
`

export default function Search() {
    const [isFriend, setIsFriend] = useState(null)
    const [friendID, setFriendID] = useState(null)
    const [searchQuery, setSearchQuery] = useState(null)
    let query = null;

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const userID = useSelector((state) => state.user.user.id)
    const userRole = useSelector((state) => state.user.user.role)
    const baseUrl = import.meta.env.VITE_BASE_URL

    const handleSearchQuery = debounce ((e) => {
        query = e.target.value.trim();
        setSearchQuery(query);
        setIsFriend(null);
    }, 500);

    const [ fetchSearchResults, { loading: searchLoading, error: searchError, data: searchData }] = useLazyQuery(gql(GET_SEARCH_RESULTS), {
        variables: { userID, search: searchQuery },
        skip: !searchQuery
    })
    const [fetchUserSearchResults, { loading: userSearchLoading, error: userSearchError, data: userSearchData }] = useLazyQuery(gql(GET_USER_FRIEND), {
        variables: { email: searchQuery, id: userID},
        skip: !emailRegex.test(searchQuery),
        fetchPolicy: 'network-only'
    })

    useEffect(() => {
        if(searchQuery) {
            fetchSearchResults()
        }
        if(emailRegex.test(searchQuery)){
            fetchUserSearchResults()
        }
    }, [searchQuery, fetchSearchResults, fetchUserSearchResults])

    // if(searchLoading) return <Loader />
    if(searchError) console.log("Error in fetching search results:",searchError.message)
    console.log("Search messages: ", searchData)

    if(userSearchError) console.log("Error in fetching user search results:",userSearchError.message)
    console.log("User search data: ", userSearchData)
    
    useEffect(() => {
        if (userSearchData) {
            const isFriendData = userSearchData.userSearch.isFriend ?? false;
            const userId = userSearchData.userSearch.user.id;
    
            if (isFriend !== isFriendData ) {
                setIsFriend(isFriendData);
            }
    
            if (userId !== friendID) {
                setFriendID(userId);
            }
        }
    }, [userSearchData, isFriend, friendID])

    const handleFriendRequest = async () => {
        if (!friendID) return;
        try {
            const response = await fetch(`${baseUrl}/message/addFriend`,{
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({friendID})
            })
            if(!response.ok){
                const error = await response.json()
                console.log("error: ",error.message);
                return
            }
            const data = await response.json()
            console.log("req sent: ", data)
            setIsFriend(true)
        } catch (error) {
            console.log("Error in fetching: ", error);
        }
    }

    return (
        <Component>
            <Wrapper>
            <Icon>
                <SearchIcon fontSize='small'/>
            </Icon>
            
            {isFriend === false && (userRole === 'event manager' || userRole === 'admin') && <Icon2 onClick={handleFriendRequest} > <AddIcon /> </Icon2>}
            <InputField
                    placeholder="Search or start a new chat"
                    onChange={handleSearchQuery}
            />
            </Wrapper>
        </Component>
    )
}
