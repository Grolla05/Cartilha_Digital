import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Header from "@/components/Header";
import SuaParte from "@/components/sections/SuaParte";
import Formulario from "@/components/sections/Formulario";
import Home from "@/app/page";

describe("Componentes e página principal", () => {
  it("renderiza a página Home com o título principal e as seções", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { name: /Esse poste precisa estar aceso agora\?/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Já reparou nisso no campus\?/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Quanto isso pesa\?/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Reporte um poste/i })).toBeInTheDocument();
  });

  it("abre e fecha o menu mobile no Header", () => {
    render(<Header />);
    const btn = screen.getByRole("button", { name: /Abrir menu/i });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(btn);
    expect(screen.getByRole("button", { name: /Fechar menu/i })).toHaveAttribute("aria-expanded", "true");
  });

  it("alterna as abas de perfil e revela mito ou verdade em SuaParte", () => {
    render(<SuaParte />);
    const tabProf = screen.getByRole("tab", { name: /Professor/i });
    fireEvent.click(tabProf);
    expect(tabProf).toHaveAttribute("aria-selected", "true");

    const mitoBtn = screen.getAllByRole("button", { name: /Mito ou verdade\? Revelar/i })[0];
    fireEvent.click(mitoBtn);
    expect(mitoBtn).toHaveAttribute("aria-expanded", "true");
  });

  it("envia o formulário de reporte e mostra mensagem de sucesso", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), { status: 200 })
    );

    render(<Formulario />);
    const localInput = screen.getByLabelText(/Local/i);
    fireEvent.change(localInput, { target: { value: "Estacionamento do prédio H" } });

    const submit = screen.getByRole("button", { name: /Enviar reporte/i });
    fireEvent.click(submit);

    await waitFor(() => {
      expect(screen.getByText(/Reporte enviado\. Obrigado por cuidar da luz do campus!/i)).toBeInTheDocument();
    });
  });
});
