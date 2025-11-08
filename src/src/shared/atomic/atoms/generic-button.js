import {LitElement, html, css} from "lit";
import "./generic-text.js";
import "../../../../colors.css"

export class GenericButton extends LitElement {
    static properties = {

        variant: {type: String, reflect: true},
        active: {type: Boolean, reflect:true},
        disabled: {type: Boolean, reflect: true},
        backgroundColor: {type: String, attribute: 'background-color'},
        type: {type: String, attribute: 'type'}
    };

    static styles = css`
    :host {
        display: inline-block;
        --button-background-color: var(--buttons-color); 
        
    }

    button {
        width: 100%;
        border: none;
        border-radius: 16px;
        padding: 0.7rem 2rem;
        font-family: inherit;
        cursor: pointer;
        transition: background-color 0.2s, filter 0.2s;
        
        /* UPDATED: We use the CSS variable and provide the fallback here */
        background-color: var(--background-color);
        color: black;
    }
    
    

    button:hover:not(:disabled) {
        filter: brightness(95%);
    }

    button:active:not(:disabled) {
        filter: brightness(90%);
    }
    
    

    
    
    

    
`;

    constructor() {
        super();
        this.type = 'button';
        this.variant = 'primary';
        this.active = false;
        this.disabled = false;
        this.backgroundColor = null;
    }

// REMOVED: The updated() method is no longer needed for this.

    _handleClick(event) {
        event.stopPropagation();
        this.dispatchEvent(new CustomEvent('click', {
            bubbles: true,
            composed: true
        }));
    }

    render() {
        // FIXED: Set the CSS variable here, right before rendering.
        // This runs on the initial render AND on every subsequent update.
        if (this.backgroundColor) {
            this.style.setProperty('--button-background-color', this.backgroundColor);
        } else {
            // Ensure we remove the property if backgroundColor is cleared
            this.style.removeProperty('--button-background-color');
        }

        return html`
        <button 
            type="${this.type}" 
            ?disabled=${this.disabled}
            @click=${this._handleClick}
        >

            <generic-text type=${this.type}>
                <slot></slot>
            </generic-text>
        </button>
    `;
    }
}

customElements.define('generic-button', GenericButton);