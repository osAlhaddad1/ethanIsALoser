import {LitElement, html, css} from "lit";

import "../molecules/exerise-header.js"


class Exercise extends LitElement {
    render() {
        console.log("app is here!")
        return html`
            <exercise-header
                    class="p-4 bg-gray-50 rounded-lg"
                    percentage="20"
                    total-hearts="5"
                    filled-hearts="4"
            ></exercise-header>
        `
    }
}

customElements.define('exercise-page', Exercise);

