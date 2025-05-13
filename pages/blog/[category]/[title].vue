<script setup>
import { queryGoPlayground } from '~/domain/blog';

const category = useRoute().params.category;
const title = useRoute().params.title;
let { data: post } = await useAsyncData(`blog-${category}-${title}`, () => {
  return queryCollection('blog').path(`/blog/${category}/${title}`).first();
});

// const goPlaygroundContent = ref('');
const v = await queryGoPlayground(post.value);
const mdcVars = { goPlaygroundContent: v.value };
console.log('mdc: ', mdcVars);
</script>

<template>
  <ContentRenderer :value="post" />
  <ProsePre language="go">
    {{ v }}
  </ProsePre>
</template>
