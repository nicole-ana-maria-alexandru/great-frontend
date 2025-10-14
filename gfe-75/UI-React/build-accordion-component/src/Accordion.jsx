import { useState } from "react";

export default function Accordion({ sections }) {
  const [openSections, setOpenSections] = useState(new Set());

  const onClickHandler = (section) => {
    //1. Create an immutable copy of the current Set
    const newOpenSections = new Set(openSections);

    //2. Toggle the section's status
    if (newOpenSections.has(section.value)) {
      newOpenSections.delete(section.value); //*if the section was opened we delete it from the open array (we close the section)
    } else {
      newOpenSections.add(section.value); //*if the section was closed we add it to the open array (we open the section)
    }

    //3. Update the state with the new Set
    setOpenSections(newOpenSections);
  };

  return (
    <div className="accordion">
      {sections.map((section) => {
        const isExpanded = openSections.has(section.value); //*check if the current section is expanded

        return (
          <div className="accordion-item" key={section.value}>
            <button
              className="accordion-item-title"
              type="button"
              onClick={() => onClickHandler(section)}
            >
              {section.title}
              <span
                aria-hidden={true}
                className={[
                  "accordion-icon",
                  isExpanded && "accordion-icon--rotated", //*if the section is expanded add the accordion rotated class
                ]
                  .filter(Boolean) //*filters keeping the truthy values and skipping the falsy ones
                  .join(" ")}
              ></span>
            </button>
            {isExpanded && ( //*if the section is expanded it will be rendered
              <div className="accordion-item-content">{section.content}</div>
            )}
          </div>
        );
      })}
    </div>
);
}

//! NOTES

//! The .filter(Boolean) trick is a common JavaScript idiom used to remove falsy values from an array, leaving behind only the truthy ones.


//? REQUIREMENTS

/*
TODO Build an Accordion component that displays a list of vertically stacked sections that each contain a title and content snippet. Some HTML is provided for you as example contents along with a chevron icon.

Requirements
By default, all sections are collapsed and are hidden from view.
Clicking on a section title toggles the contents.
If the section is collapsed, the section will be expanded and the contents will be displayed.
If the section is expanded, the section will be collapsed and the contents will be hidden.
The sections are independent of each other.
Example
Try out an example of an accordion component.

Notes
The focus of this question is on functionality, not the styling. Do not spend too much time writing custom CSS.
You may modify the markup (e.g. adding ids, data attributes, replacing some tags, etc) and use client-side rendering instead.
You may want to think about ways to improve the user experience of the application and implement them (you get bonus credit for doing that during interviews).
*/

//! SOLUTION EXPLANATION

/*
*Solution
Implementing a basic (not fully accessible) Accordion component using UI frameworks is quite simple due to the fact that only one state value is needed, the expanded/collapsed states of each section. UI frameworks also help to keep the state and the UI in sync, which we'd have to implement on our own if we were to use in Vanilla JavaScript.

*Props (API Design)
Part of the complexity of building a component is designing the API for it. In the case of a component-based framework, this would be the properties of the component. At the bare minimum, we will need the following props/attributes:

sections: A list of item objects. Each item is an object with the fields:
value: A unique identifier for the accordion item.
title: The text label to show in the accordion title.
contents: The contents to show when the section is expanded.

*State
We can use ES6 Set to keep track of the sections which are expanded. When the section title is clicked, check if the section's value is within the set. The value will be removed from the set if it's inside and added it into the set otherwise.

*Test cases
All the provided sections should be displayed.
Clicking on a collapsed section's title should expand it.
Clicking on an expanded section's title should collapse it.
Test that all sections are allowed to expand and collapse independently.
Test that you are able to initialize multiple instances of the component, each with independent states.

*Accessibility
Interactive elements need to be focusable, so we'll use a <button> for the title.

The ARIA Authoring Practices Guide for Accordion has a long list of guidelines for the ARIA roles, states, and properties to add to the various elements of an accordion. Accordion II and Accordion III will focus on improving the accessibility of the Accordion component.
*/


