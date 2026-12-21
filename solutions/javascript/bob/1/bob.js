export const hey = (message) => {
  const speech = message.trim();

  if (speech === "") return "Fine. Be that way!";

  const isQuestion = speech.endsWith("?");
  const isYelling  = /[A-Z]/.test(speech) && speech === speech.toUpperCase();

  if (isYelling && isQuestion) return "Calm down, I know what I'm doing!";
  if (isYelling)               return "Whoa, chill out!";
  if (isQuestion)              return "Sure.";
  return "Whatever.";
};   