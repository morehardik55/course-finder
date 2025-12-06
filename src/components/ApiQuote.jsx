import { useEffect, useState } from "react";

export default function ApiQuote() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    fetch("https://zenquotes.io/api/random")
      .then((res) => res.json())
      .then((data) => setQuote(data[0].q));
  }, []);

  return <p style={{ fontStyle: "italic", marginTop: "20px" }}>{quote}</p>;
}
