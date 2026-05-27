import { describe, test, expect } from "vitest"; // 👈 CRITICAL: Explicitly import Vitest globals
import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom"; // Syncs DOM matchers
import App from "./App"; // Adjust this relative path if your test is in a __tests__ subfolder

describe("Personal Blog App Grading Assessment", () => {
  test("renders Header, About, and ArticleList components with accurate props", () => {
    render(<App />);

    // 1. Validate Header components
    const headerHeading = screen.getByRole("heading", { level: 1 });
    expect(headerHeading).toBeInTheDocument();
    expect(headerHeading.textContent).toBe("Under the Hood");

    // 2. Validate About components
    const profileImg = screen.getByAltText("blog logo");
    expect(profileImg).toBeInTheDocument();
    expect(profileImg).toHaveAttribute("src", "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=215&h=215&fit=crop");
    
    const aboutText = screen.getByText(/A blog about learning React/i);
    expect(aboutText).toBeInTheDocument();

    // 3. Validate ArticleList & Article Components
    const articles = screen.getAllByRole("article");
    expect(articles.length).toBe(2);

    const firstArticleTitle = screen.getByRole("heading", { name: "Components 101", level: 3 });
    expect(firstArticleTitle).toBeInTheDocument();
  });
});