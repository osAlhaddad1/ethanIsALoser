import {LitElement, html, css} from "lit";

import "../atoms/close-button.js"
import "../atoms/heart.js"
import "../atoms/progress-bar.js"


class ExerciseHeader extends LitElement {
    static properties = {
        percentage: { type: Number },
        totalHearts: { type: Number, attribute: 'total-hearts' }, // Use 'total-hearts' as the HTML attribute
        filledHearts: { type: Number, attribute: 'filled-hearts' }, // Use 'filled-hearts' as the HTML attribute
    };

    static styles = css`
                :host {
                    display: flex;
                    align-items: center;
                    gap: 16px; /* 1rem, same as space-x-4 */
                    width: 100%;
                }
                
                /* Make the progress bar fill the available space */
                progress-bar {
                    flex: 1;
                }

                .hearts {
                    display: flex;
                    align-items: center;
                    gap: 4px; /* 0.25rem, same as space-x-1 */
                    /* Ensure hearts don't shrink */
                    flex-shrink: 0;
                }
            `;

    constructor() {
        super();
        // Set default values
        this.percentage = 0;
        this.totalHearts = 3;
        this.filledHearts = 0;
    }

    render() {
        // Create an array of hearts to render
        // We create an empty array of length 'totalHearts'
        // Then we map over it. The '?' prefix on an attribute
        // means it will be added only if the expression is true.
        const hearts = Array(this.totalHearts).fill(0).map((_, index) => {
            return html`
                        <heart-icon ?filled=${index < this.filledHearts}></heart-icon>
                    `;
        });

        return html`
                    <close-button @close-click=${this._handleClose}></close-button>
                    
                    <!-- 
                      We use the .percentage property binding (note the dot)
                      to pass the value down to the progress-bar atom.
                    -->
                    <progress-bar .percentage=${this.percentage}></progress-bar>
                    
                    <div class="hearts">
                        ${hearts}
                    </div>
                `;
    }

    _handleClose() {
        // The atom fired an event, and the molecule can listen for it
        console.log('Close event received by <exercise-header>');
        // The molecule can now fire its own, more specific event
        this.dispatchEvent(new CustomEvent('exercise-close', { bubbles: true, composed: true }));
    }
}
customElements.define('exercise-header', ExerciseHeader);