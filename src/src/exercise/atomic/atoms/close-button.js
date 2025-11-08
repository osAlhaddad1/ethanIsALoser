import {LitElement, html, css, svg} from "lit";


class CloseButton extends LitElement {
    // Simple styling for the button
    static styles = css`
                button {
                    background: none;
                    border: none;
                    padding: 4px;
                    cursor: pointer;
                    border-radius: 99px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: background-color 0.2s ease;
                }
                button:hover {
                    background-color: #f0f0f0;
                }
                svg {
                    width: 24px;
                    height: 24px;
                    stroke: #a0a0a0; /* Grey color from image */
                }
            `;

    render() {
        return html`
                    <button @click=${this._onClick} aria-label="Close">
                        ${svg`
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor">
                              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                            </svg>
                        `}
                    </button>
                `;
    }

    _onClick() {
        // Fire a custom event so parent components can listen
        this.dispatchEvent(new CustomEvent('close-click', { bubbles: true, composed: true }));
        console.log('Close button clicked');
    }
}
customElements.define('close-button', CloseButton);