import conf from '../conf/conf'
import { Client, ID, Databases, Storage, Query } from 'appwrite'

export class UploadService {
  client = new Client()
  bucket

  constructor () {
    this.client.setEndpoint(conf.appwriteUrl).setProject(conf.appwriteProjectId)

    this.bucket = new Storage(this.client)
  }

  async uploadFile (file) {
    if (!file) {
      return null
    }
    try {
      return await this.bucket.createFile(
        conf.appwriteBucketId,
        ID.unique(),
        file
      )
    } catch (error) {
      console.log('appwrite :: uploadFile  ::  error ', error)
      return { success: false, error: error.message }
    }
  }

  async deleteFile (fileId) {
    // if (!fileId) {
    //   return null
    // }
    try {
      await this.bucket.deleteFile(conf.appwriteBucketId, fileId) //

      return true
    } catch (error) {
      console.log('appwrite :: deleteFile ::  error ', error)
      return false
    }
  }

  getFilePreview (fileId) {
    console.log('getFilePreview called with fileId:', fileId) // 👈 Debug
    // console.log('post.featuredImage:', featuredImage)

    try {
      return this.bucket.getFileView(conf.appwriteBucketId, fileId)
    } catch (error) {
      console.log('getFilePreview error:', error)
      return null
    }
  }
}

const uploadService = new UploadService()
export default uploadService
