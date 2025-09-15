// Map file names to require() so React Native can load local images.
export const imageMap = {
  "affirmation1.jpg": require("./images/affirmation1.jpg"),
  "star.png": require("./images/star.png"),
};

export const getImageSource = (fileName) => {
  return imageMap[fileName] ?? require("./images/affirmation1.jpg");
};