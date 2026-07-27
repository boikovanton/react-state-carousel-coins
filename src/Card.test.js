import { render } from "@testing-library/react";
import Card from "./Card";

const testCard = {
  src: "test-image.jpg",
  caption: "Test image"
};

it("renders without crashing", () => {
  render(
    <Card
      src={testCard.src}
      caption={testCard.caption}
    />
  );
});

it("matches snapshot", () => {
  const { asFragment } = render(
    <Card
      src={testCard.src}
      caption={testCard.caption}
    />
  );

  expect(asFragment()).toMatchSnapshot();
});