---
layout: default
---

# Code in Columns

<div class="cols">
<div>

```python
def fib(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a
```

</div>
<div>

```rust
fn fib(n: u32) -> u64 {
    let (mut a, mut b) = (0, 1);
    for _ in 0..n {
        (a, b) = (b, a + b);
    }
    a
}
```

</div>
</div>

<p class="note">Lorem ipsum: <code>fib</code> dolor sit amet.</p>

<!--
.cols: two equal columns by default. Each <div> column stacks its children.
Inline code in a .note is set in the accent colour.
-->

---
layout: default
---

# Code and Output

<div class="cols">
<div>

```python
for n in range(3):
    print(n, fib(n))
```

</div>
<pre class="trace">0 0
1 1
2 1</pre>
<div>

```python
print(fib(40))
```

</div>
<pre class="trace">102334155</pre>
</div>

<!--
.cols wraps extra children into new rows, so each code block sits beside its output.
pre.trace is a log or output panel; it stretches to the row height.
-->

---
layout: default
---

# Trace and Table

<div class="cols">
<pre class="trace">t=1 <span class="accent">id=7</span> start
t=2 <span class="accent">id=7</span> wait
t=5 <span class="accent">id=7</span> done
t=6 id=8 start</pre>
<div>
<div class="label">Lorem at t=6</div>
<table>
<thead><tr><th>ID</th><th>Start</th><th>End</th></tr></thead>
<tbody>
<tr><td>7</td><td>1</td><td>5</td></tr>
<tr><td>8</td><td>6</td><td>—</td></tr>
</tbody>
</table>
</div>
</div>

<!--
.accent highlights the one thing to look at. .label is a small caption above a block;
use it only when the block is unclear without it.
-->

---
layout: default
---

# Comparison Table

<table>
<thead><tr><th>Lorem</th><th>Ipsum dolor sit amet</th></tr></thead>
<tbody>
<tr><td><b>Consectetur</b></td><td>Sed do eiusmod tempor incididunt</td></tr>
<tr><td><b>Adipiscing</b></td><td>Ut labore et dolore magna aliqua</td></tr>
<tr><td><b>Elit</b></td><td>Ut enim ad minim veniam</td></tr>
</tbody>
</table>

<!--
Tables have one style. Use <b> for row headers.
-->

---
layout: default
---

# Lead and Fit

<p class="lead">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

<div class="fit">

```python
total = sum(fib(n) for n in range(10))
```

</div>

<p class="note">Sed do eiusmod tempor incididunt ut labore.</p>

<!--
.lead sits directly under the title. .fit shrinks a block to its content width,
for code or traces that would look stretched across the full slide.
-->
