<template>
  <el-table
    v-loading="loading === 'loading'"
    :data="data"
    header-cell-class-name="table-header"
    :class="`w-100 ${data.length > 0 && '!max-h-[762px] !overflow-auto'}`"
    @row-click="handleRowClick"
  >
    <el-table-column min-width="300px">
      <template #header>
        <shared-typography
          tag="span"
          variant="body-extra-small"
          weight="medium"
          class="text-secondary-800"
          :label="$t('user')"
        />
      </template>
      <template #default="scope">
        <div
          class="flex items-center gap-4 cursor-pointer"
          @click="emit('preview', scope.row)"
        >
          <shared-avatar
            :src="scope.row.sub_account.image"
            :firstname="scope.row.sub_account.fullname.split(' ')[0]"
            :lastname="scope.row.sub_account.fullname.split(' ')[1]"
          />
          <div class="flex flex-col">
            <shared-typography
              tag="span"
              variant="body-small"
              weight="medium"
              class="text-slate-600"
              :label="`${scope.row.sub_account.fullname.split(' ')[0]} ${
                scope.row?.sub_account?.fullname?.split(' ')[1] ?? ''
              }`"
            />
            <shared-typography
              tag="span"
              variant="body-small"
              class="text-secondary-800"
              :label="scope.row.sub_account.email"
            />
          </div>
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="140px">
      <template #header>
        <div class="flex items-center">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800"
            :label="$t('created_at')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="flex items-center">
          <div class="flex items-center">
            <shared-typography
              tag="span"
              variant="body-small"
              weight="medium"
              class="text-slate-600"
              :label="timeAgoHelper(scope.row.created_at)"
            />
          </div>
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="120px">
      <template #header>
        <div class="flex items-center justify-center w-full">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800"
            :label="$t('credit_balance')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="w-full flex justify-center">
          <shared-typography
            tag="span"
            variant="body-small"
            weight="medium"
            class="text-slate-600"
            :label="`${scope.row.sub_account.credit}`"
          />
        </div>
      </template>
    </el-table-column>
    <el-table-column min-width="140px">
      <template #header>
        <div class="flex items-center justify-center w-full">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800"
            :label="$t('group')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="w-full flex justify-center">
          <shared-typography
            tag="span"
            variant="body-small"
            weight="medium"
            class="text-slate-600"
            :label="scope.row.group_name"
          />
        </div>
      </template>
    </el-table-column>

    <el-table-column min-width="180px" column-key="status">
      <template #header>
        <div class="flex items-center justify-center w-full">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800"
            :label="$t('status')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="w-full flex justify-center">
          <el-switch
            @change="(value: any) => {
              useUpdateStatus.form.value.status = value;
              useUpdateStatus.uid.value = scope.row.sub_account_uid;
              useUpdateStatus.update();
            }"
            v-model="scope.row.status"
          />
        </div>
      </template>
    </el-table-column>

    <el-table-column min-width="80px" column-key="action">
      <template #header>
        <div class="flex items-center justify-center w-full">
          <shared-typography
            tag="span"
            variant="body-extra-small"
            weight="medium"
            class="text-secondary-800"
            :label="$t('order.action')"
          />
        </div>
      </template>
      <template #default="scope">
        <div class="w-full flex justify-center py-2">
          <div class="flex items-center gap-5 py-2">
            <IconsEyeOpen
              class="transition-all hover:scale-125 cursor-pointer"
              @click="emit('preview', scope.row)"
            />
            <IconsTrash
              class="transition-all hover:scale-125 cursor-pointer"
              @click="emit('delete', scope.row.sub_account_uid)"
            />
          </div>
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<script setup lang="ts">
import { timeAgoHelper } from "~/helpers/time";
import useUpdateStatusComposable from "~/composables/subaccount/use.update.status.composable";
import type { IGetSubAccount } from "~/types/dto/subaccount";

interface Props {
  data: IGetSubAccount[];
  loading: "pending" | "loading" | "completed";
}

interface EmitEvents {
  (e: "preview", data: IGetSubAccount): void;
  (e: "delete", uid: string): void;
}

const props = defineProps<Props>();
const emit = defineEmits<EmitEvents>();
const useUpdateStatus = useUpdateStatusComposable();

const handleRowClick = (row: any, column: any, event: Event) => {
  const columnKey = column.columnKey

  if(['action', 'status'].includes(columnKey)){
    return
  }

  emit('preview', row)
}
</script>
