import {
  Button,
  VStack,
  HStack,
  Heading,
  Box,
  Center,
  Flex,
} from "@chakra-ui/react";
import React from "react";

const Start = ({ onStart }) => {
  return (
    <Flex flexDirection={"column"} gap={"1em"} alignItems={"center"}>
      <Heading textStyle={"5xl"}>Quizzical</Heading>
      <p>React project to test my Knowledge</p>
      <Button
        colorPalette="green"
        mt={"2em"}
        size={"lg"}
        width={"100%"}
        onClick={onStart}
      >
        Start quiz
      </Button>
    </Flex>
  );
};

export default Start;
