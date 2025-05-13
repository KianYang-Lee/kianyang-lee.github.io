// import { type BlogCollectionItem as ContentBlogCollectionItem } from '@nuxt/content';

// export type BlogCollectionItem = ContentBlogCollectionItem;

export enum BlogCategory {
  Golang = 'golang',
}

type Blog = {
  category: string;
  datePublished: Date;
  lastUpdated: Date;
  goPlaygroundUrl: string | undefined;
};

export async function queryGoPlayground(goBlog: Blog) {
  if (isGoBlog(goBlog) && hasGoPlaygroundUrl(goBlog.goPlaygroundUrl)) {
    const result = await useFetch(goBlog.goPlaygroundUrl);
    return result.data;
  }
}

function isGoBlog(goBlog: Blog) {
  return goBlog.category.localeCompare(BlogCategory.Golang) === 0;
}

function hasGoPlaygroundUrl(url: string | undefined): url is string {
  return !!url;
}
