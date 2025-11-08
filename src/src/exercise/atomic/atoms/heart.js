import {LitElement, html, css, svg} from "lit";


class HeartIcon extends LitElement {
    // Define `filled` as a property.
    // `reflect: true` means the 'filled' attribute will be added/removed
    // from the HTML tag when the property changes.
    static properties = {
        filled: { type: Boolean, reflect: true },
    };

    static styles = css`
        :host {
            display: inline-block;
            width: 28px;
            height: 28px;
            /* cursor: pointer; <-- REMOVED this */
        }

        svg {
            width: 100%;
            height: 100%;
        }

        /* When the :host (the component tag) has the [filled] attribute, the heart is red */

        :host([filled]) .heart {
            fill: #ef4444; /* red-500 */
            stroke: #ff8585;
        }

        /* When it does NOT have the [filled] attribute, it's grey */

        :host(:not([filled])) .heart {
            fill: #d1d5db; /* gray-300 */
            stroke: #d1d5db;
        }
    `;

    constructor() {
        super();
        this.filled = false; // Default to empty (grey)

    }

    render() {
        return html`
                    ${svg`
                        <svg class="heart" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke-width="1.5" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                    `}
                `;
    }


}
customElements.define('heart-icon', HeartIcon);