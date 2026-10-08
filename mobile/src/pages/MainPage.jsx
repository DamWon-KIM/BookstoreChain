import styled from 'styled-components';
function MainPage(){

    return(
        <PageWrapper>
            <h1>Welcome to the Main Page</h1>
        </PageWrapper>
    );
};

export default MainPage;

//CSS
const PageWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color : white;
`;