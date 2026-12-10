# Final Project Journal

# Wednesday, December 9

I'd completed the presentation assets [here](assets/CART253-PRESENTATION-1.pdf) and completed the per-character actions around displacement, aspect ratio prior to the presentation. The main tension in the work seemed to be around the typographic hierarchy. Though it's preserved in some sense through the array being rendered in order, as the effects are applied and layered, the text can quickly go from something legible to illegible, from a sign to a shape. For me, this joins a bit more on my broader work and research interests.

Prior to the submission I've refactored the slider creation, variables, as well as the text typing functionality. I also added a ctrl-s hotkey to make the image more useable. 


# Sunday, November 29

I've continued working on the prototype as well as the presentation materials for next Wednesday's class. I've completed most of the typography effects that apply at the level of the entire visual. I'd also like to add more controls for the scanline and slider, and maybe one additional visual effect.

I still need to complete per-letter transformations before class, as well as the exports for the functionality to be complete. I've decided to remove re-ordering the functions from my scope. I didn't found it created significantly more compelling visual effects. Using the data and .json file have made it significantly easier to create larger arrays. 

An additional item I want to work on is the UX for the sliders, checkboxes, and selections. I've found that I can style them using html/css. I'd like to maybe use some neater radio buttons, clearer labels, etc. as it currently isn't immediately obvious what is doing what. I also intend on refactoring the code before handing in, as it's gotten a bit messy.

While I find that typography is great for driving simple visual effects I don't feel like I'm making sufficient connections to my broader practices/artistic interests. I am hopeful that making more innovative/detailed text effects at the letter level will let me create more complex effects.

Image progress for the current state:

![Process photo](/final/assets/images/journalimage.png)

# Saturday, November 21

My first step to this project is to define my objectives. Basing myself on my past prototypes, I will create a typography tool that can work off a short sentence. The goal is to allow the user to create abstract or more legible 

### Goals
The user will be able to create and modify simple typographic effects.

## Features

### Canvas level
The following actions can be done at the level of the entire canvas:

- The user can export the result as an image.
- The user can specify the resolution of the image.
- The user can select a pre-specified color palette

### Typography level 

The following transformations will be able to be applied at the level of the entire typographic element. The entire text will be transformed in a single function:

- Apply some noisiness / disturbance
- Shear the text
- Scale X, Y
- Select the font family
- Interrupt the text via an item the background color (eg. applying an array of horizontal lines)
- Adjust the outline   

### Per-letter

The following transformations can apply per letter and are moderated by the user via a factor that scales the transformation.  The function applies to each element separately rather than applying to the whole text.

- letter scale on x, y axis
- letter rotation
- letter position (eg. on a curve)
- blur (eg. letters will be drawn at different blurring level)


## References
- https://typespecimens.xyz/builder/
- https://editor.p5js.org/selina_wkh/full/tbADcQcs3
- https://robinkiesel.de/stoer-en.html
- https://spacetypegenerator.com/field.html

