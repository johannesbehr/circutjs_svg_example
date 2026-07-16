# CircuitJS + SVG Example

This repository demonstrates how an interactive SVG visualization can be coupled with a **CircuitJS** simulation.

The example shows a simple tank process:

- A tank is visualized using SVG.
- Two valves are controlled by a CircuitJS circuit.
- The tank level changes dynamically depending on the valve states.
- The current fill level is fed back into CircuitJS as an analog sensor signal.

The goal of this project is to demonstrate how **CircuitJS** can be connected to external JavaScript applications, making it possible to build interactive process simulations for teaching, demonstrations, or experiments.

---

## Live Demo

The example can be tested directly in your browser:

👉 **https://johannesbehr.github.io/circutjs_svg_example/**

---

## About CircuitJS

**This repository is NOT the official CircuitJS project and is not maintained by Paul Falstad.**

It only contains a small example application demonstrating how to integrate CircuitJS with an external SVG-based visualization.

The official CircuitJS project can be found here:

- https://github.com/pfalstad/circuitjs1

Many thanks to **Paul Falstad** and all contributors for creating and maintaining CircuitJS.

---

## How it works

The simulation consists of two independent parts:

- **CircuitJS** simulates the electrical control circuit.
- **SVG + JavaScript** simulate the process (tank, valves, fill level).

Communication between both parts is done via the CircuitJS JavaScript API:

- CircuitJS outputs control the SVG valves.
- The SVG simulation calculates the tank level.
- The calculated level is returned to CircuitJS as an external analog input.

This architecture can easily be extended to simulate pumps, motors, conveyors, traffic lights, PLC exercises, or complete industrial processes.

---

## License

The code contained in this repository (except for CircuitJS itself) is released under the **MIT License**.

You are free to use, modify and distribute it, both privately and commercially.

CircuitJS is distributed under its own license. Please refer to the official CircuitJS repository for licensing information.

```
