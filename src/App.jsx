import { useEffect, useRef, useState } from "react";
import {
  Button,
  VStack,
  HStack,
  Heading,
  Box,
  Center,
  Image,
} from "@chakra-ui/react";
import QuestionsLayout from "./components/QuestionsLayout";
import Start from "./components/Start";

function App() {
  const hasRun = useRef(false);
  const url = `https://opentdb.com/api.php?amount=10`;
  const [start, setStart] = useState(false);
  const [questions, setQuestions] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!hasRun.current) {
      console.log("Making the api call");
      const fetchData = async () => {
        try {
          const response = await fetch(url);
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          const result = await response.json();
          setQuestions(result.results);
        } catch (error) {
          setError(error);
          console.log(`This is the error ${error}`);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }

    hasRun.current = true;
  }, [url]);
  console.log(questions);

  return (
    <Box
      display={"flex"}
      justifyContent={"center"}
      alignItems={"center"}
      height={"100vh"}
      bg={"#DBDEF0"}
      maxW={"100%"}
    >
      <Image
        src="/src/assets/blobs1.png"
        scale={"150%"}
        overflow={"hidden"}
        position={"absolute"}
        top={-100}
        right={-50}
      />

      {!start && <Start onStart={() => setStart((prev) => !prev)} />}
      {start && <QuestionsLayout questions={questions} />}
      <Box pos={"absolute"} bottom={0} left={0} zIndex={2}>
        <Image
          scale={"350%"}
          src="/src/assets/blobs.png"
          width={{ base: "100%", sm: "80%", md: "90%" }} // Responsive size for different screen sizes
          height={{ base: "100%", sm: "80%", md: "90%" }} // Make sure the height is responsive too
          overflow={"hidden"}
        />
      </Box>
    </Box>
  );
}

export default App;
