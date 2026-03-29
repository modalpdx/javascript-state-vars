# javascript-state-vars

Using JavaScript Proxy objects, this enables the developer to define custom code to run automatically when a defined state variable is either read or changed.

If you miss React's useEffect() in non-React web apps, this may provide just enough of useEffect() to satisfy your need. Maybe. 

A few differences:

- useEffect() handles special actions like "mount" and "unmount" of components. This doesn't do that.
- Need to render after changing a state variable? Please feel free. It won't happen automatically. useEffect() likes triggering renderings.
- You can run code when a state variable is read as well as when its value changes. useEffect(), I believe, does not do that.
- You have the option of triggering code or NOT triggering code when a state variable value changes. useEffect() definitely does not offer that, and I sincerely wish it did (yeah, if-statements blah blah blah. Not the same thing).

Comments in the code hopefully explain all of this. There is more typing in this README.md file than there is actual code. Just read the code. A function for a shared functions file is offered as well as an example of this thing implemented in an HTML page. Hopefully that covers it.
