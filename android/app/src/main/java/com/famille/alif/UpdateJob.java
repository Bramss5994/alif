package com.famille.alif;

import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;

/** Vérifie les mises à jour en arrière-plan (environ toutes les 6 h, avec Internet), même appli fermée. */
public class UpdateJob extends JobService {
    private static final int ID = 4242;

    public static void schedule(Context ctx) {
        JobScheduler js = (JobScheduler) ctx.getSystemService(Context.JOB_SCHEDULER_SERVICE);
        if (js == null) return;
        for (JobInfo j : js.getAllPendingJobs()) if (j.getId() == ID) return;
        JobInfo info = new JobInfo.Builder(ID, new ComponentName(ctx, UpdateJob.class))
                .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
                .setPeriodic(6 * 3600 * 1000L)
                .setPersisted(true)
                .build();
        try { js.schedule(info); } catch (Exception ignored) { }
    }

    @Override
    public boolean onStartJob(JobParameters params) {
        new Updater(this, null).check(false, () -> jobFinished(params, false));
        return true;
    }

    @Override
    public boolean onStopJob(JobParameters params) { return true; }
}
