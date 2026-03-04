import { create } from "zustand";
import {
  combine,
  createJSONStorage,
  devtools,
  persist,
  subscribeWithSelector,
} from "zustand/middleware";
import { immer } from "zustand/middleware/immer";
// type Store = {
//   count: number;
//   actions: {
//     increase: () => void;
//     decrease: () => void;
//   };
// };

export const useCounterStore = create(
  devtools(
    persist(
      subscribeWithSelector(
        immer(
          combine({ count: 0 }, (set, get) => ({
            actions: {
              increase: () => {
                set((state) => {
                  state.count++;
                });
                // const count = get().count;
                // set({ count: count + 1 });
                // set((state) => ({ count: state.count + 1 }));
              },
              decrease: () => {
                // set((state) => ({ count: state.count - 1 }));
                set((state) => {
                  state.count--;
                });
              },
            },
          })),
        ),
      ),
      {
        name: "count-store",
        partialize: (store) => ({ count: store.count }),
        storage: createJSONStorage(() => sessionStorage),
      },
    ),
    {
      name: "count-store",
    },
  ),
);

useCounterStore.subscribe(
  (store) => store.count,
  (count, prevCount) => {
    console.log(count, prevCount);
    const store = useCounterStore.getState();
    // useCounterStore.setState({ count: store.count + 1 });
  },
);

// export const useCounterStore = create<Store>((set, get) => ({
//   count: 0,
//   actions: {
//     increase: () => {
//       // const count = get().count;
//       // set({ count: count + 1 });
//       set((store) => ({ count: store.count + 1 }));
//     },
//     decrease: () => {
//       set((store) => ({ count: store.count - 1 }));
//     },
//   },
// }));

export const useCount = () => {
  const count = useCounterStore((state) => state.count);
  return count;
};
export const useIncreaseCount = () => {
  const increase = useCounterStore((state) => state.actions.increase);
  return increase;
};
export const useDecreaseCount = () => {
  const decrease = useCounterStore((state) => state.actions.decrease);
  return decrease;
};
