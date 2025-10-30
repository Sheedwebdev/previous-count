import React  from 'react';
import styled from 'styled-components';

function PreviousCount() {
  const [count, setCount] = React.useState(0);
  const previousCountRef = React.useRef();

  const smallIncrement = function() {
    previousCountRef.current = count;
    setCount(count + 1);
  }
  
  const smallDecrement = function() {
    previousCountRef.current = count;
    setCount(count - 1);
  }
  
  const largeIncrement = function() {
    previousCountRef.current = count;
    setCount(count + 10);
  }
  
  const largeDecrement = function() {
    previousCountRef.current = count;
    setCount(count - 10);
  }

  const reset = function() {
    previousCountRef.current = count;
    setCount(0);
  }
  
  const randomNum = function() {
    previousCountRef.current = count;
    setCount(Math.floor(Math.random() * 100) + 1);
  }

  const timesTwo = function() {
    previousCountRef.current = count;
    setCount(count * 2);
  }

  const dividedByTwo = function() {
    previousCountRef.current = count;
    setCount(count / 2);
  }
  

  return (
    <>
      <Wrapper>
        <Card>
          <CountUpdate>Count: {count}</CountUpdate>
          <CountUpdate>Previoius Count: {previousCountRef.current ?? "None Yet"}</CountUpdate>
          <ButtonContainer>
            <Button onClick={smallIncrement}>
              Add 1
            </Button>
            <Button onClick={smallDecrement}>
              Minus 1
            </Button>
            <Button onClick={largeIncrement}>
              Add 10
            </Button>
            <Button onClick={largeDecrement}>
              Minus 10
            </Button>
            <Button onClick={timesTwo}>
              * 2
            </Button>
            <Button onClick={dividedByTwo}>
              / 2
            </Button>
            <Button onClick={randomNum}>
              Random 
            </Button>
            <Button onClick={reset}>
              Reset
            </Button>
          </ButtonContainer>
        </Card>
      </Wrapper>
    </>
  );
}

const CountUpdate = styled.p`
  margin: 0;
  margin-bottom: 10px;
  font-size: 1.5rem;
  font-weight: 600;
`;

const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100vw;
  background: hsl(45deg 100% 50%);
`;

const Card = styled.div`
display: flex;
flex-direction: column;
height: 400px;
width: 425px;
background: hsl(0deg 0% 100%);;
justify-content: center;
align-items: center;
/* box-shadow: 5px 5px 15px 0px hsl(0deg 0% 83%), -5px -5px 15px 0px hsl(0deg 0% 83%); */
`;

const ButtonContainer  = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
  align-items: center;
`;

const Button = styled.button`
background: hsl(45deg 100% 50%);
color: hsl(0deg 0% 0%);
padding: 20px 20px;
border-radius: 8px;
border: none;
font-size: 1rem;
  font-weight: 600;
cursor: pointer;

  &:hover {
      background: hsl(0deg 0% 0%);
      color: hsl(0deg 0% 100%);
  }
`;
  

export default PreviousCount;