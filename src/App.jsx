import { useState } from "react";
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
  const [start, setStart] = useState(false);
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
      {start && <QuestionsLayout />}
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
