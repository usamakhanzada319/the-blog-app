import { Client, ID, Databases, Storage, Query } from 'appwrite'
import conf from '../conf/conf'

export class Services {
  client = new Client()
  databases
  bucket

  constructor () {
    this.client.setEndpoint(conf.appwriteUrl).setProject(conf.appwriteProjectId)
    this.databases = new Databases(this.client)
    this.bucket = new Storage(this.client)
  }
  async createPost ({ title, slug, content, featuredImage, status, userId }) {
    try {
      return await this.databases.createDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug, //document id
        {
          title,
          slug,
          content,
          featuredImage,
          status,
          userId
        }
      )
    } catch (error) {
      console.log('appwrite :: createPost ::  error ', error)
      throw error
    }
  }

  async updatePost (slug, { title, content, featuredImage, status }) {
    try {
      return await this.databases.updateDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug,
        { title, content, featuredImage, status }
      )
    } catch (error) {
      console.log('appwrite :: updatePost ::  error ', error)
      throw error
    }
  }

  async deletePost (slug) {
    try {
      await this.databases.deleteDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug
      )
      return true
    } catch (error) {
      console.log('appwrite :: deletePost ::  error ', error)
      return false
    }
  }

  async getPost (slug) {
    try {
      return await this.databases.getDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug
      )
    } catch (error) {
      console.log('appwrite :: getPost ::  error ', error)
      throw error
    }
  }

  async getPosts (querys = [Query.equal('status', 'active')]) {
    //database m collection m indexes bani the jis waja sy hm ye querys laga sakty hn
    try {
      return await this.databases.listDocuments(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        querys
      )
    } catch (error) {
      console.log('appwrite :: getPosts ::  error ', error)
      return { documents: [] }//
    }
  }
}

const service = new Services() // ya ha is ka object bana kr export kar raye hn
export default service
