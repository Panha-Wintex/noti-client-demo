import { ElNotification } from "element-plus";
import exportContactGroupID from "~/services/export/export.contact.group.id.service";

export default function () {
  const { t } = useI18n();

  const state = reactive({
    uid: "" as string,
    status: "pending" as "pending" | "loading" | "completed",
  });

  const exportData = async (
    onSuccess: Function = () => {},
    onError = () => {}
  ) => {
    state.status = "loading";

    const { data, status, message } = await exportContactGroupID({
      uid: state.uid,
    });

    if (status === "success" && data) {
      const link = document.createElement("a");
      link.href = data.url;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      ElNotification({ title: t("success"), type: "success" });
    } else if (status === "error") {
      ElNotification({
        title: t("something_wrong"),
        message: message,
        type: "error",
      });

      onError();
    }
    state.status = "completed";
  };

  return {
    ...toRefs(state),
    exportData,
  };
}
