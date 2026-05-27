import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "../components/App";

describe("Personal Blog App Grading Assessment", () => {
  test("renders Header, About, and ArticleList components with accurate props", () => {
    render(<App />);

    // 1. Validate Header
    const headerHeading = screen.getByRole("heading", { level: 1 });
    expect(headerHeading).toBeInTheDocument();
    expect(headerHeading.textContent).toBe("Under the Hood");

    // 2. Validate About
    const profileImg = screen.getByAltText("blog logo");
    expect(profileImg).toBeInTheDocument();
    expect(profileImg).toHaveAttribute("src", "https://via.placeholder.com/215");
    
    const aboutText = screen.getByText(/A blog about learning React/i);
    expect(aboutText).toBeInTheDocument();

    // 3. Validate ArticleList & Article Components
    const articles = screen.getAllByRole("article");
    expect(articles.length).toBe(2);

    const firstArticleTitle = screen.getByRole("heading", { name: "Components 101", level: 3 });
    expect(firstArticleTitle).toBeInTheDocument();
  });
});