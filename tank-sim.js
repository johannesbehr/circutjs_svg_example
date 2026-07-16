const STYLE_GREEN = "fill:#00FF00;fill-opacity:1;stroke:#000000;stroke-width:2";
const STYLE_RED = "fill:#FF0000;fill-opacity:1;stroke:#000000;stroke-width:2";


class TankSim {

    constructor(root) {

        this.root = root;

        this.valve1 = root.getElementById("valve1");
        this.valve2 = root.getElementById("valve2");
        this.fluid  = root.getElementById("fluid");
        this.txtOverflow = root.getElementById("txtOverflow");
        this.txtDryrun = root.getElementById("txtDryrun");

        this.valve1Flow = 0.25;
        this.valve2Flow = -0.50;
        


        // Originalwerte des Rechtecks merken
        this.minY = parseFloat(this.fluid.getAttribute("y"));
        this.minHeight = parseFloat(this.fluid.getAttribute("height"));

        // Tankoberkante aus dem SVG
        this.maxHeight = 308.0;          // Höhe des Tanks
        this.bottomY = this.minY + this.minHeight;

        this.level = 0;                  // 0...100 %

        this.valve1State = false;
        this.valve2State = false;

        this.interval = null;

        this.updateValveColors();
        this.updateFluid();
    }

    start() {

        if (this.interval)
            return;

        this.interval = setInterval(() => this.tick(), 50);
    }

    stop() {

        clearInterval(this.interval);
        this.interval = null;
    }

    tick() {

        if (this.valve1State)
            this.level += this.valve1Flow;

        if (this.valve2State)
            this.level += this.valve2Flow;

        this.level = Math.max(0, Math.min(100, this.level));

        this.updateFluid();
    }

    setValve1(open) {
        if(this.valve1State!=open){
            this.valve1State = open;
            this.updateValveColors();
        }
    }

    setValve2(open) {
        if(this.valve2State!=open){
            this.valve2State = open;
            this.updateValveColors();
        }
    }

    setLevel(percent) {
        const newLevel = Math.max(0, Math.min(100, percent));
        if (this.level != newLevel) {
            this.level = newLevel;
            this.updateFluid();
        }
    }

    getLevel() {
        return this.level;
    }

    updateValveColors() {

        this.valve1.setAttribute("style", this.valve1State ? STYLE_GREEN : STYLE_RED);
        this.valve2.setAttribute("style", this.valve2State ? STYLE_GREEN : STYLE_RED);
    }

    updateFluid() {

        const h = this.maxHeight * this.level / 100;

        this.fluid.setAttribute("height", h);

        // Oberkante verschieben, Unterkante bleibt stehen
        this.fluid.setAttribute("y", this.bottomY - h);
        
        this.txtOverflow.setAttribute("visibility", this.level >= 100 ? "visible" : "hidden");
        this.txtDryrun.setAttribute("visibility", this.level <= 0 ? "visible" : "hidden");
        
        
    }
}