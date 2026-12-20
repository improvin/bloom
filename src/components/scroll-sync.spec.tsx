import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { ScrollSync, useScrollSync } from './scroll-sync';

// A list's header and rows scroll their columns as one.

function Row({ name }: { name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollSync(ref);
  return <div ref={ref} data-testid={name} />;
}

describe('ScrollSync', () => {
  afterEach(cleanup);

  it('scrolls the other rows to where one was scrolled', () => {
    render(
      <ScrollSync>
        <Row name="header" />
        <Row name="first" />
        <Row name="second" />
      </ScrollSync>,
    );
    const first = screen.getByTestId('first');
    first.scrollLeft = 120;
    fireEvent.scroll(first);
    expect(screen.getByTestId('header').scrollLeft).toBe(120);
    expect(screen.getByTestId('second').scrollLeft).toBe(120);
  });

  it('starts a row that comes later where the others are', () => {
    const { rerender } = render(
      <ScrollSync>
        <Row name="header" />
      </ScrollSync>,
    );
    const header = screen.getByTestId('header');
    header.scrollLeft = 80;
    fireEvent.scroll(header);
    rerender(
      <ScrollSync>
        <Row name="header" />
        <Row name="late" />
      </ScrollSync>,
    );
    expect(screen.getByTestId('late').scrollLeft).toBe(80);
  });

  it('follows the row the user is on: a follower does not answer back', () => {
    render(
      <ScrollSync>
        <Row name="header" />
        <Row name="first" />
      </ScrollSync>,
    );
    const first = screen.getByTestId('first');
    const header = screen.getByTestId('header');
    fireEvent.pointerDown(first);
    first.scrollLeft = 400;
    fireEvent.scroll(first);
    // The header stopped at its own end, as a browser clamps it.
    header.scrollLeft = 336;
    fireEvent.scroll(header);
    expect(first.scrollLeft).toBe(400);
    // Until the user takes the header.
    fireEvent.focusIn(header);
    header.scrollLeft = 100;
    fireEvent.scroll(header);
    expect(first.scrollLeft).toBe(100);
  });

  it('forgets a row that is gone', () => {
    const { rerender } = render(
      <ScrollSync>
        <Row name="header" />
        <Row name="first" />
      </ScrollSync>,
    );
    const first = screen.getByTestId('first');
    fireEvent.pointerDown(first);
    rerender(
      <ScrollSync>
        <Row name="header" />
        <Row name="second" />
      </ScrollSync>,
    );
    const second = screen.getByTestId('second');
    second.scrollLeft = 60;
    fireEvent.scroll(second);
    expect(screen.getByTestId('header').scrollLeft).toBe(60);
  });

  it('leaves a row that did not ask to be synced alone', () => {
    function Plain() {
      const ref = useRef<HTMLDivElement>(null);
      useScrollSync(ref, false);
      return <div ref={ref} data-testid="plain" />;
    }
    render(
      <ScrollSync>
        <Row name="first" />
        <Plain />
      </ScrollSync>,
    );
    const first = screen.getByTestId('first');
    first.scrollLeft = 90;
    fireEvent.scroll(first);
    expect(screen.getByTestId('plain').scrollLeft).toBe(0);
  });

  it('leaves a row outside a ScrollSync alone', () => {
    render(
      <>
        <Row name="a" />
        <Row name="b" />
      </>,
    );
    const a = screen.getByTestId('a');
    a.scrollLeft = 50;
    fireEvent.scroll(a);
    expect(screen.getByTestId('b').scrollLeft).toBe(0);
  });
});
