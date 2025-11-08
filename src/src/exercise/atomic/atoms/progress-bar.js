import {LitElement, html, css} from "lit";


class ProgressBar extends LitElement {
    static properties = {
        percentage: { type: Number, reflect: true },
    };

    static styles = css`
        :host {
            display: block;
            width: 100%;
        }

        .container {
            width: 100%;
            height: 16px;
            background-color: #e5e7eb; /* gray-200 */
            border-radius: 99px; /* Fully rounded */
            overflow: hidden; /* Hide the parts of the fill bar that overflow */
        }

        .fill {
            height: 100%;
            background-color: #aa1643; /* gray-300 */
            border-radius: 99px;
            transition: width 0.3s ease-in-out;
        }
    `;

    constructor() {
        super();
        this.percentage = 0;
    }

    render() {
        // Clamp percentage between 0 and 100
        const clampedPercent = Math.max(0, Math.min(100, this.percentage));

        return html`
                    <div class="container" role="progressbar" aria-valuenow=${this.percentage} aria-valuemin="0" aria-valuemax="100">
                        <!-- We apply the width dynamically using an inline style -->
                        <div class="fill" style="width: ${clampedPercent}%"></div>
                    </div>
                `;
    }
}
customElements.define('progress-bar', ProgressBar);