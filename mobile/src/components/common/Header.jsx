import styled from "styled-components";
import LogoImg from "../../assets/common/logo.png";
import { useNavigate } from "react-router-dom";

function Header(){

    const navigate = useNavigate();

    return(
        <HeaderWrapper>
            <Logo src={LogoImg} onClick={() => navigate("/")}/>
            <ButtonWrapper>
                <Button onClick={() => navigate("/")}>홈</Button>
                <Button onClick={() => navigate("/login")}>로그인</Button>
                <Button onClick={() => navigate("/signup")}>회원가입</Button>
                <Button onClick={() => navigate("/mypage")}>마이페이지</Button>
                <Button onClick={() => navigate("/board")}>게시판</Button>
                <Button onClick={() => navigate("/board/map")}>지도 연동</Button>
                <Button onClick={() => navigate("/board/map/bookstore")}>가까운 독립서점</Button>
                <Button onClick={() => navigate("/board/map/bookstore/detail")}>가까운 독립서점 상세</Button>
                <Button onClick={() => navigate("/board/map/bookstore/review")}>가까운 독립서점 리뷰</Button>
                <Button onClick={() => navigate("/curator")}>큐레이터 소개</Button>
                <Button onClick={() => navigate("/curator/list")}>큐레이터 리스트</Button>
                <Button onClick={() => navigate("/curator/detail")}>큐레이터 상세</Button>
                <Button onClick={() => navigate("/bookstore")}>독립서점</Button>
                <Button onClick={() => navigate("/bookstore/curator")}>독립서점 큐레이터</Button>
                <Button onClick={() => navigate("/bookstore/register")}>독립서점 등록</Button>
                <Button onClick={() => navigate("/bookstore/modify")}>독립서점 수정</Button>
                <Button onClick={() => navigate("/bookstore/detail")}>독립서점 상세</Button>
                <Button onClick={() => navigate("/bookstore/list")}>독립서점 목록</Button>
                <Button onClick={() => navigate("/bookstore/search")}>독립서점 검색</Button>
                <Button onClick={() => navigate("/bookstore/review")}>독립서점 리뷰</Button>
                <Button onClick={() => navigate("/bookstore/review/write")}>독립서점 리뷰 작성</Button>
                <Button onClick={() => navigate("/bookstore/review/edit")}>독립서점 리뷰 수정</Button>
                <Button onClick={() => navigate("/bookstore/review/detail")}>독립서점 리뷰 상세</Button>
                <Button onClick={() => navigate("/bookstore/review/list")}>독립서점 리뷰 목록</Button>
                <Button onClick={() => navigate("/bookstore/review/search")}>독립서점 리뷰 검색</Button>
                <Button onClick={() => navigate("/bookstore/review/like")}>독립서점 리뷰 좋아요</Button>
                <Button onClick={() => navigate("/bookstore/review/report")}>독립서점 리뷰 신고</Button>
                <Button onClick={() => navigate("/bookstore/review/comment")}>독립서점 리뷰 댓글</Button>
                <Button onClick={() => navigate("/bookstore/review/comment/write")}>독립서점 리뷰 댓글 작성</Button>
            </ButtonWrapper>
        </HeaderWrapper>
    );

   

}

 export default Header;

    const HeaderWrapper = styled.div`
	position: fixed;
    padding: 0 3em;
    width: 100%;
    height: 6em;
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 100;
    box-sizing: border-box;
`;

const StyledLogoImg = styled.img`
    height: 5.3125em;
    cursor: pointer;
`;

const ButtonWrapper = styled.div`
    height: 5.3125em;
    line-height: 5.3125em;
    display: flex;
`;

const Button = styled.div`
    margin-left: 4em;
    font-size: 1.375em;
    cursor: pointer;
`;