var gulp = require('gulp');
var sass = require('gulp-sass');

// Compila el SASS a CSS
gulp.task('sass', function(){
	return gulp.src('scss/style.scss')
		.pipe(sass({ outputStyle: 'expanded' }).on('error', sass.logError))
		.pipe(gulp.dest('css'));
});

// Vigila los cambios en los .scss
gulp.task('watch', function(){
	gulp.watch('scss/**/*.scss', ['sass']);
});

gulp.task('default', ['sass', 'watch']);
