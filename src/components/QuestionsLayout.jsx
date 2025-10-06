import { Box, Flex, List, Button } from "@chakra-ui/react";
import React from "react";

const QuestionsLayout = ({ questions }) => {
  // Call to api and store to variable
  // Display the questions and answers
  // We need a questions component to receive the questions and answers

  /* in the api
  correct_answer
  incorrect_answers:[]
  question

  */
  const formattedQuestions = questions.map((q) => {
    const revisedQuestions = q.incorrect_answers.push(q.correct_answer);
    console.log(revisedQuestions);
    return { ...q, revisedQuestions };
  });

  const questionsList = formattedQuestions.map((q) => {
    return (
      <List.Item key={q.question}>
        <h2>{q.question}</h2>
        {q.incorrect_answers.map((answer) => (
          <Button>{answer}</Button>
        ))}
      </List.Item>
    );
  });

  return (
    <Flex flexDirection={"column"}>
      <List.Root as="ol">{questionsList}</List.Root>
    </Flex>
  );
};

export default QuestionsLayout;
