import {useState} from "react";
import styled from "styled-components";

const RADIUS = 245; // 중앙 원과 주변 원 사이 거리(px)

const CATEGORIES = [
    {id: 1, code : 'Sanchaekja', angle: 140},//code:'OOBookstore'
    {id: 2, code : 'Jongro Bookstore', angle: 180},//code:'OOBookstore' //
    {id: 3, code: 'Hongik Bookstore', angle : 220},//code:'OOBookstore' 
];

export default function SearchBookstore() {
  const [selectedCategory, setSelectedCategory] = useState(null);


  return (
    <PageWrapper>
      <HeaderArea>
        <Title>Welcome to the Search Bookstore Page</Title>
        {selectedCategory && (
          <SelectedText>
            선택됨: {selectedCategory.id} ({selectedCategory.code})
          </SelectedText>
        )}
      </HeaderArea>

      <CircleStage>
        <MainCircle>독립서점</MainCircle>

        {CATEGORIES.map((item, index) => {
          
          return (
            <SatelliteCircle
              key={item.id}
              type="button"
              $angle={item.angle}
              $radius={RADIUS}
              $active={selectedCategory?.id === item.id}
              onClick={() => setSelectedCategory(item)}
            >
              {item.id}
            </SatelliteCircle>
          );
        })}
      </CircleStage>
    </PageWrapper>
  );
}

const PageWrapper = styled.div`
  min-height: 100vh;
  width: 100%;
  background-color: #a0d3f1;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px 16px;
  box-sizing: border-box;
  overflow-x: hidden;
`;

const HeaderArea = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 16px;
  z-index: 2;
`;

const Title = styled.h1`
  font-size: 28px;
  margin: 0 0 8px;
  text-align: center;
`;

const SelectedText = styled.p`
  margin: 0;
  font-size: 16px;
  color: #e0aeae;
`;

const CircleStage = styled.div`
  position: relative;
  width: 760px;
  height: 760px;
  max-width: 200vw;
  max-height: 200vw;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const MainCircle = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 250px;
  height: 250px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background-color: #a89a9a;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 20px;
`;

const SatelliteCircle = styled.button`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 106px;
  height: 106px;
  border: none;
  border-radius: 50%;
  background-color: ${(props) => (props.$active ? "#f2b8b5" : "#d98282")};
  color: #1f1e1e;
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translate(-50%, -50%)
    rotate(${(props) => props.$angle}deg)
    translateY(${(props) => -props.$radius}px)
    rotate(${(props) => -props.$angle}deg);
  transition: transform 0.2s ease, background-color 0.2s ease;

  &:hover {
    transform: translate(-50%, -50%)
      rotate(${(props) => props.$angle}deg)
      translateY(${(props) => -props.$radius - 6}px)
      rotate(${(props) => -props.$angle}deg);
  }
`;