import {GoAlert, GoBell, GoCheck, GoTrash} from 'react-icons/go'
import Badge from './components/Badge'
import Button from './components/Button'

/* ==========================================================================
   Nothing in this file is annotated, and that is normal. A component that
   takes no props needs no types, and TypeScript works the rest out on its
   own.

   The interesting part is what happens when you get something WRONG in
   here. Try the four experiments at the bottom.
   ========================================================================== */

const App = () => {
  // No annotation needed anywhere in this file. TypeScript reads the
  // 'Buy now' and concludes, on its own, that label is a string and will
  // always be a string. Inference does most of the work in a React app,
  // which is why typed React has far fewer annotations in it than people
  // expect to see.
  const label = 'Buy now'

  const handleBuy = () => {
    console.log('CLICK!')
  }

  return (
    <div className="mx-auto max-w-xl p-8 flex flex-col gap-3 items-start">
      <h1 className="text-3xl mb-2">Button, in TypeScript</h1>

      {/* variant is optional, so leaving it off is legal and the default
          in Button.tsx fills in 'primary' */}
      <Button onClick={handleBuy}>
        <GoBell />
        {label}
      </Button>

      <Button variant="secondary" rounded>
        Secondary
      </Button>

      <Button variant="danger" onClick={() => console.log('DELETE')}>
        <GoTrash />
        Delete
      </Button>

      <Button variant="warning" outline rounded>
        Are you sure?
      </Button>

      <Button variant="success" outline>
        Success
      </Button>

      {/* disabled is not a prop we declared. It works because our
          interface extends the real button's props. */}
      <Button variant="secondary" disabled>
        Disabled
      </Button>

      {/* ----------------------------------------------------------------
          FOUR THINGS TO TRY. Uncomment one at a time and read the error
          BEFORE you fix it. None of these would have been caught in Week 4.

          1. A colour that does not exist:
             <Button variant="purple">Nope</Button>

          2. A typo in a prop name:
             <Button varient="danger">Nope</Button>

          3. A button with no label at all:
             <Button />

          4. A handler that is not a function:
             <Button onClick="handleBuy">Nope</Button>

          5. Inference, with no types written at all. Change label above
             to the number 7, then change {label} to {label.toUpperCase()}.
             The error is about numbers not having toUpperCase, which is
             the actual problem, and nobody ever told TypeScript what
             label was.
          ---------------------------------------------------------------- */}
      {/* ================================================================
          HOMEWORK 4: Badge, four+ times with different props
          ================================================================ */}
      <h2 className="text-2xl mt-8 mb-2">Badge</h2>
      <div className="flex flex-wrap items-center gap-2">
        {/* no variant, no size: defaults to 'neutral' and 'md' */}
        <Badge>Draft</Badge>

        <Badge variant="info" size="sm">
          v2.1
        </Badge>

        {/* onClick and className were never declared on Badge. They work
            because BadgeProps includes everything a real <span> takes. */}
        <Badge
          variant="success"
          size="lg"
          className="cursor-pointer"
          onClick={() => console.log('BADGE CLICK')}
        >
          Shipped
        </Badge>

        {/* an icon is only allowed WITH a label (homework 6) */}
        <Badge variant="warning" icon={<GoAlert />} iconLabel="Warning">
          Low stock
        </Badge>

        <Badge
          variant="danger"
          size="sm"
          icon={<GoCheck />}
          iconLabel="Done"
          title="Tooltip from a plain span prop"
        >
          Overdue
        </Badge>
      </div>

      {/* ================================================================
          HOMEWORK 5: Badge used wrong, four times. Each one was really
          written, run through `npx tsc --noEmit`, and then fixed. The
          error text is pasted exactly as tsc printed it.

          1. A variant that is not in the union:
             <Badge variant="purple">Nope</Badge>

             error TS2322: Type '"purple"' is not assignable to type
             'BadgeVariant | undefined'.

             Fix: variant="danger" (or any of the five).

          2. A typo in a prop name:
             <Badge varient="danger">Nope</Badge>

             error TS2322: Type '{ children: string; varient: string; }' is
             not assignable to type 'IntrinsicAttributes & BadgeProps'.
               Property 'varient' does not exist on type
               'IntrinsicAttributes & BadgeProps'. Did you mean 'variant'?

             Fix: variant="danger".

          3. No children at all:
             <Badge />

             error TS2322: Type '{}' is not assignable to type
             'IntrinsicAttributes & BadgeProps'.

             (Shorter than Button's version. Because BadgeProps contains a
             union, tsc reports the whole object not matching rather than
             naming 'children' as the missing property. Hovering in the
             editor gives the longer explanation.)

             Fix: <Badge>Something</Badge>.

          4. A handler given a string instead of a function:
             <Badge onClick="handleClick">Nope</Badge>

             error TS2322: Type 'string' is not assignable to type
             'MouseEventHandler<HTMLSpanElement>'.

             Fix: onClick={() => console.log('BADGE CLICK')}. Note that we
             never typed onClick ourselves; the type came from <span>.

          And the homework 6 rule, an icon with no label:
             <Badge icon={<GoAlert />}>Nope</Badge>

             error TS2322: Type '{ children: string; icon: Element; }' is
             not assignable to type 'IntrinsicAttributes & BadgeProps'.
               Property 'iconLabel' is missing in type '{ children: string;
               icon: Element; }' but required in type '{ icon: ReactNode;
               iconLabel: string; }'.

             Fix: add iconLabel="Warning". With the label it compiles.
          ================================================================ */}
    </div>
  )
}

export default App
