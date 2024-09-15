'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = Object.keys(robot).reduce((acc, key) => {
    if (acc[robot[key]]) {
      return {
        ...acc,
        err: true,
      };
    }

    return {
      ...acc,
      [robot[key]]: key,
    };
  }, {});

  if (result.err) {
    return null;
  }

  return result;
}

module.exports = inverseRobot;
