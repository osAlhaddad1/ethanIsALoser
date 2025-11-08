import {html, css, LitElement} from "lit";
import "../../../../colors.css"

export class GenericText extends LitElement {

    static properties = {
        type: {type: String, reflect: true},
    };

    constructor() {
        super();
        this.type = 'normal';
    }

    /**
     * Define the component's styles.
     */
    static styles = css`
        
        :host {
            display: block; /* Make it behave like a div or p tag */

            font-family: "Fira Code", Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
            line-height: 1.5;
            font-weight: 400;

            color-scheme: light dark;
            color: var(--text-color-primary);


            font-synthesis: none;
            text-rendering: optimizeLegibility;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
        

        }

        
        :host([type="normal"]) {
            font-size: 1rem; /* 16px */
            font-weight: 400; /* Normal weight */
        }

        
        :host([type="big-header"]) {
            font-size: 2.5rem; /* 40px */
            font-weight: 700; /* Bold */
            line-height: 1.1;
        }

        
        :host([type="sub-header"]) {
            font-size: 1.25rem;
            font-weight: 500; 
            line-height: 1.2;
        }
        
        
        :host([type="small"]) {
            font-size: 0.875rem; /* 14px */
            font-weight: 400;
            color: #555;
        }
    `;


    render() {
        return html`<slot></slot>`;
    }
}


customElements.define('generic-text', GenericText);