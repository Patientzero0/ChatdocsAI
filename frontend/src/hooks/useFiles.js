import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import fileService from '../services/fileservice'
import { toast } from 'react-hot-toast'

export const useFiles = () => {
  const queryClient = useQueryClient()

  // Fetch all files
  const {
    data: files = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['files'],
    queryFn: () => fileService.getFiles(),
    refetchInterval: 5000, // Refetch every 5 seconds
  })

  // Upload file mutation
  const uploadMutation = useMutation({
    mutationFn: ({ file, onProgress }) =>
      fileService.uploadFile(file, onProgress),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['files'] })
      toast.success('File uploaded successfully!')
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Upload failed')
    },
  })

  // Delete file mutation
  const deleteMutation = useMutation({
    mutationFn: (fileId) => fileService.deleteFile(fileId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['files'] })
      toast.success('File deleted successfully!')
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Delete failed')
    },
  })

  return {
    files,
    isLoading,
    isError,
    uploadFile: (vars, opts) => uploadMutation.mutate(vars, opts),
    isUploading: uploadMutation.isLoading,
    deleteFile: (id, opts) => deleteMutation.mutate(id, opts),
    isDeleting: deleteMutation.isLoading,
  }
}

export default useFiles