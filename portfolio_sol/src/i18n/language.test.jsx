import { fireEvent, render, screen } from "@testing-library/react";
import { RouterProvider } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { createAppRouter } from "../app/router";
import { translateContent } from "./translations";

function renderRoute(path = "/") {
  render(<RouterProvider router={createAppRouter([path])} />);
}

describe("language toggle", () => {
  afterEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "es";
  });

  it("switches the home page between Spanish and English", () => {
    renderRoute();

    expect(screen.getByRole("heading", { level: 2, name: "Sobre mí" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Cambiar idioma a inglés" }));

    expect(document.documentElement.lang).toBe("en");
    expect(screen.getByRole("heading", { level: 2, name: "About me" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Contact" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View projects/ })).toBeInTheDocument();
    expect(screen.getByText("Message on WhatsApp")).toBeInTheDocument();
    expect(screen.getByText("Web design and development by")).toBeInTheDocument();
    expect(window.localStorage.getItem("portfolio-language")).toBe("en");

    fireEvent.click(screen.getByRole("button", { name: "Switch language to Spanish" }));
    expect(screen.getByRole("heading", { level: 2, name: "Sobre mí" })).toBeInTheDocument();
  });

  it("translates case study UI", () => {
    window.localStorage.setItem("portfolio-language", "en");
    renderRoute("/portfolio/aqualand");

    return screen.findByText(/Back to portfolio/).then(() => {
      expect(screen.getByText("General Merchandise")).toBeInTheDocument();
      expect(screen.getByText("Next client")).toBeInTheDocument();
    });
  });
});

describe("translateContent", () => {
  it("translates known Spanish content and keeps unknown text", () => {
    expect(translateContent("Carruseles", "en")).toBe("Carousels");
    expect(translateContent("Catálogo 2", "en")).toBe("Catalog 2");
    expect(translateContent("Edición 1", "en")).toBe("Edition 1");
    expect(translateContent("Peumax", "en")).toBe("Peumax");
    expect(translateContent("Carruseles", "es")).toBe("Carruseles");
  });
});
