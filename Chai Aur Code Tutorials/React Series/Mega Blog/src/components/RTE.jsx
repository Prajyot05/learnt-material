import React, { useRef } from 'react';
import {Editor } from '@tinymce/tinymce-react';
import {Controller } from 'react-hook-form';
import conf from '../conf/conf.js';

export default function RTE({name, control, label, defaultValue =""}) {
  const editorRef = useRef(null);
  const log = () => {
    if (editorRef.current) {
      console.log(editorRef.current.getContent());
    }
  }

  return (
    <div className='w-full'> 
    {label && <label className='inline-block mb-1 pl-1'>{label}</label>}

    <Controller
    name={name || "content"}
    control={control}
    render={({field: {onChange}}) => (
        // <Editor
        // initialValue={defaultValue}
        // init={{
        //     initialValue: defaultValue,
        //     height: 500,
        //     menubar: true,
            // plugins: [
            //     "image",
            //     "advlist",
            //     "autolink",
            //     "lists",
            //     "link",
            //     "image",
            //     "charmap",
            //     "preview",
            //     "anchor",
            //     "searchreplace",
            //     "visualblocks",
            //     "code",
            //     "fullscreen",
            //     "insertdatetime",
            //     "media",
            //     "table",
            //     "code",
            //     "help",
            //     "wordcount",
            //     "anchor",
            // ],
            // toolbar:
            // "undo redo | blocks | image | bold italic forecolor | alignleft aligncenter bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent |removeformat | help",
            // content_style: "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }"
        // }}
        // onEditorChange={onChange}
        // />
        // <Editor
        // apiKey= {conf.tinyMceApiKey}
        // onInit={(evt, editor) => editorRef.current = editor}
        // initialValue={defaultValue}
        // init={{
        //   height: 500,
        //   menubar: true,
        //   plugins: [
        //         "image",
        //         "advlist",
        //         "autolink",
        //         "lists",
        //         "link",
        //         "image",
        //         "charmap",
        //         "preview",
        //         "anchor",
        //         "searchreplace",
        //         "visualblocks",
        //         "code",
        //         "fullscreen",
        //         "insertdatetime",
        //         "media",
        //         "table",
        //         "code",
        //         "help",
        //         "wordcount",
        //         "anchor",
        //     ],
        //     toolbar:
        //     "undo redo | blocks | image | bold italic forecolor | alignleft aligncenter bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent |removeformat | help",
        //     content_style: "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }"
        // }}
        // onEditorChange={onChange}

        <Editor
        apiKey={conf.tinyMceApiKey}
        init={{
          plugins: 'anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount linkchecker',
          toolbar: 'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat',
        }}
        initialValue="Welcome to TinyMCE!"
      />
    )}
    />
    </div>
  )
}