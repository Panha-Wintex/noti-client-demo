<template>
  <div
    :class="[
      action == 'REMOVE ALL' ? 'grid-cols-5' : 'grid-cols-7',
      'grid  gap-4',
    ]"
  >
    <!-- Select Subaccount -->
    <ElFormItem class="col-span-2" prop="subaccount">
      <shared-typography tag="p" variant="body-small" :label="'Subaccount'" />

      <el-autocomplete
        v-model="useSubaccount.query.value.q"
        :fetch-suggestions="
          (value, cb) => {
            useSubaccount.query.value.q = value;
            useSubaccount.getData(cb);
          }
        "
        :trigger-on-focus="false"
        size="large"
        clearable
        @clear="
          () => {
            useUpdateCredit.uid.value = '';
          }
        "
        class="inline-input w-full"
        :placeholder="'Select Subaccount'"
        @select="(item: any) => 
                { 
                  if (action == 'REMOVE ALL')  useUpdateCredit.form.value.credit = item.sub_account.credit
                    useSubaccount.query.value.q = item['sub_account']['fullname']
                    useUpdateCredit.uid.value = item.sub_account_uid

                }"
      >
        <template #default="{ item }">
          <shared-typography
            tag="span"
            variant="body-small"
            weight="semibold"
            class="text-secondary-900 dark:text-secondary-450"
            :label="item['sub_account']['fullname']"
          />
        </template>
      </el-autocomplete>
    </ElFormItem>

    <!-- Credits -->
    <ElFormItem v-if="action != 'REMOVE ALL'" class="col-span-2" prop="credits">
      <SharedInput
        v-model="useUpdateCredit.form.value.credit"
        label="Credits"
        placeholder="Credits"
      />
    </ElFormItem>

    <!-- description -->
    <ElFormItem class="col-span-2" prop="description">
      <SharedInput
        v-model="useUpdateCredit.form.value.description"
        label="Description"
        placeholder="Description"
      />
    </ElFormItem>

    <div class="flex items-center mt-3">
      <SharedButton
        :loading="useUpdateCredit.status.value == 'loading'"
        :disabled="
          !useUpdateCredit.uid.value ||
          !useUpdateCredit.form.value.credit ||
          !useUpdateCredit.form.value.description
        "
        @click="
          () => {
            if (action == 'REMOVE' || action == 'REMOVE ALL')
              useUpdateCredit.form.value.credit = `-${useUpdateCredit.form.value.credit}`;
            useUpdateCredit.update(async () => {
              useSubaccount.query.value.q = '';
              emit('update');
            });
          }
        "
        :variants="action == 'ADD' ? 'default' : 'danger'"
      >
        <SharedTypography
          :label="
            action != 'ADD'
              ? action == 'REMOVE'
                ? 'Delete Credit'
                : 'Delete Credit All'
              : 'Add Credit'
          "
          weight="medium"
          tag="p"
          variant="body-small"
        />
      </SharedButton>
    </div>
  </div>
</template>
<script setup lang="ts">
import useSubaccountComposable from "~/composables/subaccount/use.subaccount.composable";
import useUpdateCreditComposable from "~/composables/subaccount/use.update.credit.composable";

const props = defineProps({
  action: {
    type: String as PropType<"ADD" | "REMOVE" | "REMOVE ALL">,
    default: "ADD",
    required: true,
  },
});

const useSubaccount = useSubaccountComposable();
const useUpdateCredit = useUpdateCreditComposable();

const emit = defineEmits(["update"]);

watch(
  () => props.action,
  () => {
    useSubaccount.query.value.q = "";
    useUpdateCredit.reForm();
  }
);
</script>
<style scoped>
:deep(.el-input__icon) {
  width: 1.25em !important;
}

:deep(.el-input__wrapper) {
  border-radius: 10px !important;
  padding: 5px 11px !important;
}
</style>
