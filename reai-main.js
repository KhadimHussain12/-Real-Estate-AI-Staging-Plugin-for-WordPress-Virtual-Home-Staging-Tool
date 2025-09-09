jQuery(document).ready(function($){
    // Handle form submission
    $('#reai-form').on('submit', function(e){
        e.preventDefault();

        var fd = new FormData(this);
        fd.append('action','reai_generate');
        fd.append('nonce', reai_ajax.nonce);

        $('#reai-result').hide();

        $.ajax({
            url: reai_ajax.ajax_url,
            type: 'POST',
            contentType: false,
            processData: false,
            data: fd,
            success: function(res){
                if(res.success){
                    var data = res.data;

                    // Display both original and staged images
                    $('#reai-images').html(
                        '<p><strong>Original:</strong><br><img src="'+data.original+'" style="max-width:300px;"></p>' +
                        '<p><strong>Staged:</strong><br><img src="'+data.staged+'" style="max-width:300px;"></p>'
                    );

                    // Attach job ID to download buttons
                    $('#reai-download-pdf').attr('data-job-id', data.job_id);
                    $('#reai-export-csv').attr('data-job-id', data.job_id);

                    $('#reai-result').show();
                } else {
                    alert('Error: ' + res.data);
                }
            },
            error: function(err){
                alert('Upload failed. Please try again.');
            }
        });
    });

    // Download PDF Report
    $('#reai-download-pdf').on('click', function(){
        var jobId = $(this).data('job-id');
        var fd = new FormData();
        fd.append('action','reai_download_pdf');
        fd.append('job_id', jobId);
        fd.append('nonce', reai_ajax.nonce);

        $.ajax({
            url: reai_ajax.ajax_url,
            type: 'POST',
            data: fd,
            contentType: false,
            processData: false,
            success: function(res){
                if(res.success){
                    window.open(res.data.pdf_url, '_blank');
                } else {
                    alert('PDF Error: ' + res.data);
                }
            }
        });
    });

    // Export CSV
    $('#reai-export-csv').on('click', function(){
        var jobId = $(this).data('job-id');
        var fd = new FormData();
        fd.append('action','reai_export_csv');
        fd.append('job_id', jobId);
        fd.append('nonce', reai_ajax.nonce);

        $.ajax({
            url: reai_ajax.ajax_url,
            type: 'POST',
            data: fd,
            contentType: false,
            processData: false,
            success: function(res){
                if(res.success){
                    window.open(res.data.csv_url, '_blank');
                } else {
                    alert('CSV Error: ' + res.data);
                }
            }
        });
    });
});
