import { describe, it, expect } from "vitest";
import { proximaParada, paradaMaisProxima, estaEmParada, ehNovoGesto, arrasteConclui, PARADAS } from "../../src/passos";
import { beatState } from "../../src/beats";

describe("paradas do topo", () => {
  it("avança para a parada seguinte e volta para a anterior", () => {
    expect(proximaParada(0, 1)).toBe(0.165);
    expect(proximaParada(0.5, 1)).toBe(0.72);
    expect(proximaParada(0.72, -1)).toBe(0.165);
  });

  it("devolve null fora das pontas", () => {
    expect(proximaParada(1, 1)).toBeNull();
    expect(proximaParada(0, -1)).toBeNull();
  });

  it("acha a parada mais próxima", () => {
    expect(paradaMaisProxima(0.1)).toBe(0.165);
    expect(paradaMaisProxima(0.9)).toBe(1);
    expect(estaEmParada(0.721)).toBe(true);
    expect(estaEmParada(0.6)).toBe(false);
  });

  it("cada parada mostra uma frase inteira", () => {
    const beats: [number, number][] = [
      [0, 0.08],
      [0.13, 0.48],
      [0.54, 0.74],
      [0.8, 1],
    ];
    PARADAS.forEach((p, i) => {
      expect(beatState(p, ...beats[i]).opacity).toBe(1);
      beats.forEach((b, j) => j !== i && expect(beatState(p, ...b).opacity).toBe(0));
    });
  });
});

describe("gestos", () => {
  it("a inércia do trackpad não conta como gesto novo", () => {
    expect(ehNovoGesto(16, 30, 34)).toBe(false);
    expect(ehNovoGesto(16, 34, 34)).toBe(false);
  });

  it("pulsos da roda, pausas e força crescente contam", () => {
    expect(ehNovoGesto(70, 100, 100)).toBe(true);
    expect(ehNovoGesto(200, 5, 40)).toBe(true);
    expect(ehNovoGesto(16, 50, 30)).toBe(true);
  });

  it("o deslize do dedo conclui por distância ou por velocidade", () => {
    expect(arrasteConclui(200, 660, 600)).toBe(true);
    expect(arrasteConclui(40, 660, 60)).toBe(true);
    expect(arrasteConclui(40, 660, 600)).toBe(false);
  });
});
