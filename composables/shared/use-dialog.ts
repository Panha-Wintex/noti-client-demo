export default function () {
  const state = reactive({
    isDialogActive: false as boolean,
  });

  const toggleDialog = () => {
    state.isDialogActive = !state.isDialogActive;
  };

  return {
    ...toRefs(state),
    toggleDialog,
  };
}
