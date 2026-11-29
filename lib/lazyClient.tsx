import { lazy, Suspense, useSyncExternalStore, type ComponentType } from "react";

const subscribe = () => () => {};

/**
 * A component whose code is downloaded only when it is first shown, and
 * which is never rendered ahead of time: the prerendered landing page and
 * the first paint in the browser both show `Loading` instead.
 *
 * For the heavy views (graph, tree, 3D), which need a real browser.
 */
export function lazyClient<P extends object>(
  load: () => Promise<{ default: ComponentType<P> }>,
  Loading: ComponentType
): ComponentType<P> {
  const Lazy = lazy(load);
  return function LazyClient(props: P) {
    // False while prerendering and hydrating, true from then on.
    const inBrowser = useSyncExternalStore(subscribe, () => true, () => false);
    if (!inBrowser) return <Loading />;
    return (
      <Suspense fallback={<Loading />}>
        <Lazy {...props} />
      </Suspense>
    );
  };
}
