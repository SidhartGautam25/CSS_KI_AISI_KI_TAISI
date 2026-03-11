/*

---> h-full 
        -> simply means height:100%
        -> By default, a div only expands to be as tall as the content inside it.
        -> If you want this container to fill up the entire height of its parent, you must explicitly tell it to take up 
           100% of that space

*/


/*

---> relative 
        -> it tells the browser: "If any child inside me uses absolute positioning, they should stay inside my boundaries.
        -> whenever we want to pin something to a fix position

*/

/*

flex-[0_0_38%]
   -> maps to: flex: 0 0 38%;
   -> 0 (Flex Grow): The element will not grow to fill extra space.
   -> 0 (Flex Shrink): The element will not shrink, even if the container gets too small.
   -> 38% (Flex Basis): The element starts with a fixed width of exactly 38% of its parent container.


flex
   -> set display:flex

flex-col
   -> flex-direction : column -> this stacks children vertically
*/



/*

overflow-hidden
    -> If the content inside this is too long (like a long list), 
       this prevents it from spilling out or creating weird double-scrollbars on the page.




*/

/*
shrink-0
    -> sets flex-shrink:0
    -> it tells the browser: "No matter how much content is below this, 
       do not make this header smaller than its natural height."
    -> If it's missing: Your header might get squashed or become invisible if the list below it has a lot of items.

*/

/*

border-b border-white/8
    -> border-b applies a bottom border only
    -> border-white/8 applies white color with 8% opacity

    why /8 -> in modern dark mode and glass design, a solid white line is too harsh.
*/



/*
item-center
   -> sets align-items : center
   -> this aligh the children in center in cross axis direction ( if flex is col , then cross axis is horizontal)
*/

/*

gap-3
    -> sets gap:0.75 rem (12px)
    -> why use gap instead of margin ??
            -> Before gap, you had to put margin-right on every item except the last one.

*/

/*

w-10 h-10 rounded-full
     -> w-10 h-10: Sets both width and height to 40px ($2.5rem$).
     -> rounded-full: Sets border-radius: 9999px;. Since the width and height are equal, this creates a perfect circle.

bg-white/10 border-white/15
     -> white background and litle or slightly more visible white border 

*/

/*

flex items-center justify-center
     -> items-center justify-center: Perfectly centers any child element

*/


/*

min-w-0
    -> In flexbox, the default minimum width of an item is auto
    -> if the text inside (the name) is very long, the container will refuse to shrink, 
       pushing other elements (like the avatar) off the screen.
    -> if the container has this class property , it allows this container to shrink smaller than its content.
    -> if content inside the comp is too much then still it dont disturb the other components layout

truncate
    -> applies overflow: hidden; text-overflow: ellipsis; white-space: nowrap
    -> It cuts off long text and adds "..." at the end.
    -> min-w-0 and truncate are best friends. They almost always appear together.

*/

/*

h-px
    -> Sets the height to exactly 1px.

*/
