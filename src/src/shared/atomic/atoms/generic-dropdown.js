import {html, LitElement, css} from "lit";
import "./generic-text.js";
import "../../../../colors.css"

export class Dropdown extends LitElement {
    static styles = css`
        :host {
            color: #2a2a2aff;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            font-size: 14px;
            --background-color: var(--buttons-color); 
        }


        .dropdown {
            position: relative;
            display: inline-block; 
        }

        .select {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 1em;
            min-width: 7em;
            cursor: pointer;
            padding: 8px 16px;
            border-radius: 16px;
            background: var(--background-color);
            transition: background 0.3s ease;
            border: 1px solid transparent;
        }

        

        .caret {
            width: 0;
            height: 0;
            border-left: 6px solid transparent;
            border-right: 6px solid transparent;
            border-top: 6px solid #6e6e6eff;
            transition: transform 0.3s ease;
        }

        .caret.open {
            transform: rotate(180deg);
        }


        .menu {
            position: absolute;
            top: calc(100% + 8px); 
            left: 0;
            right: 0; 
            
            list-style: none;
            padding: 0.5em;
            margin: 0;
            background: var(--background-color);
            box-shadow: 0px 4px 4px rgba(105, 105, 105, 0.25);
            border-radius: 16px;
            z-index: 10;
            overflow-y: auto;
            
            /* 3. Hide the menu by default */
            display: none; 
        }

        /* 4. A class to show the menu when it's open */
        .menu.open {
            display: block;
        }

        .menu li {
            padding: 0.6em 0.8em;
            border-radius: 16px;
            cursor: pointer;
            margin-bottom: 0.2em;
        }

        .menu li:hover {
            background: rgba(0, 0, 0, 0.1);
        }
        
        .menu li.active {
            background: rgba(0, 0, 0, 0.1);
        }
    `;

    static properties = {
        label: {type: String},
        options: {type: Array},
        // Private state for managing open/closed state
        _isOpen: {type: Boolean, state: true},
        // Private state for the currently selected value
        _selected: {type: String, state: true}
    };

    constructor() {
        super();
        this.label = "";
        this.options = []; 
        this._isOpen = false;

    }
    

    willUpdate(changedProperties) {

        if (changedProperties.has('options') && this._selected === undefined) {

            this._selected = this.options.includes(this.label) 
                                ? this.label 
                                : (this.options.length > 0 ? this.options[0] : '');
        }
    }
    
    
    _toggleMenu() {
        this._isOpen = !this._isOpen;
    }

    _selectOption(option) {
        this._selected = option;
        this._isOpen = false; // Close menu after selection
        // Dispatch an event so parent components know the value changed
        this.dispatchEvent(new CustomEvent('change', { detail: { value: this._selected } }));
    }

    render() {
        return html`
            <div class="dropdown">
                <div class="select ${this._isOpen ? 'open' : ''}" @click=${this._toggleMenu}>
                    <span class="selected"><generic-text type="normal">${this._selected}</generic-text></span>
                    <div class="caret ${this._isOpen ? 'open' : ''}"></div>
                </div>
                <ul class="menu ${this._isOpen ? 'open' : ''}">
                    ${this.options.map(option => html`
                        <li 
                            class=${option === this._selected ? 'active' : ''}
                            @click=${() => this._selectOption(option)}
                        >
                        <generic-text type="normal">
                            ${option}
                        </generic-text>

                        </li>
                    `)}
                </ul>
            </div>
        `;
    }
}
customElements.define('generic-dropdown', Dropdown);